-- MADRASATI database foundation. Run in Supabase SQL Editor.
-- Create Auth users through Supabase Auth; never store passwords in these tables.

create type public.user_role as enum ('student','teacher','admin');
create type public.education_system as enum ('regular','services');
create type public.chat_kind as enum ('class','system_general','services_general','school_general');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.user_role not null default 'student',
  education_system public.education_system,
  grade text,
  class_name text,
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.chat_rooms (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind public.chat_kind not null,
  education_system public.education_system,
  grade text,
  class_name text,
  is_open boolean not null default true,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  constraint class_room_requires_class check (
    kind <> 'class' or (education_system is not null and grade is not null and class_name is not null)
  )
);

create table public.chat_members (
  room_id uuid references public.chat_rooms(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('member','moderator')),
  joined_at timestamptz not null default now(),
  primary key(room_id,user_id)
);

create table public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.chat_rooms(id) on delete cascade,
  sender_id uuid not null references public.profiles(id),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  is_removed boolean not null default false
);

create table public.message_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id),
  reason text not null,
  status text not null default 'pending' check (status in ('pending','reviewed','actioned','dismissed')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.school_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null default 'news',
  image_url text,
  published_at timestamptz,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.timetable_entries (
  id uuid primary key default gen_random_uuid(),
  education_system public.education_system not null,
  grade text not null,
  class_name text not null,
  weekday smallint not null check (weekday between 0 and 6),
  period_number smallint not null,
  starts_at time not null,
  ends_at time not null,
  subject text not null,
  teacher_id uuid references public.profiles(id)
);

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  details text,
  education_system public.education_system not null,
  grade text not null,
  class_name text not null,
  teacher_id uuid not null references public.profiles(id),
  due_at timestamptz,
  created_at timestamptz not null default now()
);

-- Helper: admin check. SECURITY DEFINER avoids recursive profile RLS.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin' and p.is_active); $$;

create or replace function public.is_active_user()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.is_active); $$;

create or replace function public.can_access_room(target_room uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select public.is_admin() or exists (
    select 1 from public.chat_rooms r
    join public.profiles p on p.id = auth.uid() and p.is_active
    where r.id = target_room and r.is_open and (
      exists(select 1 from public.chat_members m where m.room_id = r.id and m.user_id = p.id)
      or (r.kind = 'system_general' and p.role = 'student' and p.education_system = 'regular')
      or (r.kind = 'services_general' and p.role = 'student' and p.education_system = 'services')
      or (r.kind = 'school_general' and p.role = 'student')
      or (r.kind = 'class' and p.role = 'student' and p.education_system = r.education_system and p.grade = r.grade and p.class_name = r.class_name)
    )
  );
$$;

alter table public.profiles enable row level security;
alter table public.chat_rooms enable row level security;
alter table public.chat_members enable row level security;
alter table public.chat_messages enable row level security;
alter table public.message_reports enable row level security;
alter table public.school_posts enable row level security;
alter table public.timetable_entries enable row level security;
alter table public.assignments enable row level security;

create policy "profiles read self or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "admin manages profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create policy "rooms visible to authorized users" on public.chat_rooms for select using (public.can_access_room(id));
create policy "admin manages rooms" on public.chat_rooms for all using (public.is_admin()) with check (public.is_admin());

create policy "members visible to room users" on public.chat_members for select using (public.can_access_room(room_id));
create policy "admin manages membership" on public.chat_members for all using (public.is_admin()) with check (public.is_admin());

create policy "messages readable in authorized rooms" on public.chat_messages for select using (public.can_access_room(room_id));
create policy "authorized users send messages" on public.chat_messages for insert with check (
  sender_id = auth.uid() and public.is_active_user() and public.can_access_room(room_id)
);
create policy "sender or admin can remove message" on public.chat_messages for update using (
  sender_id = auth.uid() or public.is_admin()
) with check (sender_id = auth.uid() or public.is_admin());

create policy "users report messages" on public.message_reports for insert with check (
  reporter_id = auth.uid() and public.is_active_user()
);
create policy "reporter or admin reads reports" on public.message_reports for select using (
  reporter_id = auth.uid() or public.is_admin()
);
create policy "admin handles reports" on public.message_reports for update using (public.is_admin()) with check (public.is_admin());

create policy "published posts visible" on public.school_posts for select using (published_at is not null or public.is_admin());
create policy "admin manages posts" on public.school_posts for all using (public.is_admin()) with check (public.is_admin());

create policy "students see own class timetable" on public.timetable_entries for select using (
  public.is_admin() or exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_active and p.education_system=education_system and p.grade=grade and p.class_name=class_name)
);
create policy "admin manages timetable" on public.timetable_entries for all using (public.is_admin()) with check (public.is_admin());

create policy "students see matching assignments" on public.assignments for select using (
  public.is_admin() or teacher_id=auth.uid() or exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_active and p.education_system=education_system and p.grade=grade and p.class_name=class_name)
);
create policy "teacher or admin manages assignments" on public.assignments for all using (
  public.is_admin() or teacher_id=auth.uid()
) with check (public.is_admin() or teacher_id=auth.uid());

-- IMPORTANT:
-- 1) Provision profiles from a trusted server/admin workflow; do not let users self-assign role/system/class.
-- 2) Configure Storage buckets and policies separately before enabling uploads.
-- 3) For teacher moderation, add explicit teacher-to-class assignment table and policies before granting moderation.
-- 4) Enable Realtime only for chat_messages after testing RLS.
