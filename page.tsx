"use client";

import { useState } from "react";
import {
  ArrowLeft, ArrowUpLeft, Bell, BookOpen, CalendarDays, CheckCircle2, ChevronLeft,
  Clock3, GraduationCap, Menu, MessageCircle, Newspaper, School, ShieldCheck,
  Users, X, Mail, MapPin, Phone, Sparkles, BookMarked, ClipboardList
} from "lucide-react";

const quickLinks = [
  { icon: CalendarDays, title: "جدول الحصص", desc: "تابع حصصك ومواعيدك", href: "#login" },
  { icon: BookOpen, title: "المناهج الدراسية", desc: "المواد والمحتوى الدراسي", href: "#about" },
  { icon: Newspaper, title: "الأخبار والإعلانات", desc: "كل جديد داخل المدرسة", href: "#news" },
  { icon: Sparkles, title: "الأنشطة والفعاليات", desc: "شارك في حياة المدرسة", href: "#events" },
];

const news = [
  { tag: "إعلان", date: "إعلانات المدرسة", title: "تابع الإعلانات والتعليمات الرسمية من خلال منصة مدرستي", desc: "سيتم نشر الأخبار والمواعيد والتحديثات المعتمدة من إدارة المدرسة هنا.", icon: Newspaper },
  { tag: "تعليم", date: "المحتوى الدراسي", title: "مساحة منظمة للمناهج والمواد الدراسية", desc: "الوصول إلى المحتوى الدراسي والجداول والواجبات من مكان واحد.", icon: BookMarked },
  { tag: "أنشطة", date: "الحياة المدرسية", title: "الأنشطة والفعاليات الطلابية", desc: "تابع الفعاليات القادمة وشارك في الأنشطة المدرسية.", icon: Sparkles },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  function submitLogin(e: React.FormEvent) {
    e.preventDefault();
    setNotice("واجهة تسجيل الدخول جاهزة. لإتاحة الحسابات الفعلية، اربط المشروع بمشروع Supabase وأكمل إعداد المستخدمين والصلاحيات كما هو موضح في README.");
  }

  return (
    <main>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#">
            <span className="brand-mark"><School size={25}/></span>
            <span><b>مدرستي</b><small>MADRASATI</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="فتح القائمة">{mobileOpen ? <X/> : <Menu/>}</button>
          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            <a href="#">الرئيسية</a><a href="#about">عن المدرسة</a><a href="#news">الأخبار والإعلانات</a>
            <a href="#learning">المناهج الدراسية</a><a href="#events">الأنشطة والفعاليات</a><a href="#contact">تواصل معنا</a>
          </nav>
          <button className="login-btn" onClick={() => setLoginOpen(true)}>تسجيل الدخول <ArrowLeft size={16}/></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" aria-hidden="true"></div>
        <div className="hero-shade"></div>
        <div className="container hero-content">
          <div className="eyebrow"><span></span> المنصة الرقمية لمدرسة بهتيم الثانوية بنين</div>
          <h1>مدرستي..<br/><em>معًا نصنع مستقبلًا أفضل.</em></h1>
          <p>مساحة تعليمية تجمع الطلاب والمعلمين والإدارة، وتقرّب كل ما تحتاجه في رحلتك الدراسية من مكان واحد.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#about">اكتشف مدرستنا <ArrowLeft size={17}/></a>
            <button className="outline-btn" onClick={() => setLoginOpen(true)}>الدخول إلى المنصة <ArrowUpLeft size={17}/></button>
          </div>
          <div className="hero-note"><ShieldCheck size={17}/> بيئة مدرسية رقمية منظمة وآمنة</div>
        </div>
        <div className="hero-bottom container">
          <div className="hero-bottom-card"><span className="hero-mini-icon"><GraduationCap/></span><span><b>تعلم منظم</b><small>المناهج والجداول والواجبات</small></span></div>
          <div className="hero-bottom-card"><span className="hero-mini-icon"><Users/></span><span><b>مجتمع مدرسي</b><small>تواصل بإشراف المدرسة</small></span></div>
          <div className="hero-bottom-card"><span className="hero-mini-icon"><Bell/></span><span><b>كل جديد</b><small>أخبار وإعلانات المدرسة</small></span></div>
        </div>
      </section>

      <section className="section quick-section" id="learning">
        <div className="container">
          <div className="section-heading"><div><span className="kicker">ابدأ من هنا</span><h2>كل ما تحتاجه.. <em>في مكان واحد</em></h2></div><p>وصول سريع إلى أهم خدمات المنصة.</p></div>
          <div className="quick-grid">{quickLinks.map((item) => <a className="quick-card" href={item.href} key={item.title}><span className="quick-icon"><item.icon size={22}/></span><span className="quick-text"><b>{item.title}</b><small>{item.desc}</small></span><ChevronLeft className="quick-arrow" size={19}/></a>)}</div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual"><div className="about-photo"></div><div className="about-stamp"><School size={23}/><b>مدرسة بهتيم<br/>الثانوية بنين</b></div></div>
          <div className="about-copy"><span className="kicker">عن مدرستنا</span><h2>تعليم يصنع الفرق،<br/><em>ومجتمع يصنع المستقبل.</em></h2><p>تأتي منصة مدرستي لتكون بوابة رقمية تجمع الخدمات والمعلومات المدرسية في تجربة واحدة سهلة الاستخدام، وتدعم التواصل المنظم بين الطلاب والمعلمين وإدارة المدرسة.</p><div className="about-points"><div><CheckCircle2/><span>معلومات مدرسية في مكان واحد</span></div><div><CheckCircle2/><span>تجربة سهلة على الهاتف والكمبيوتر</span></div><div><CheckCircle2/><span>مساحات رقمية وفق صلاحيات واضحة</span></div></div><a className="text-link" href="#contact">تعرف على المدرسة <ArrowLeft size={16}/></a></div>
        </div>
      </section>

      <section className="section news-section" id="news">
        <div className="container">
          <div className="section-heading"><div><span className="kicker">ابقَ على اطلاع</span><h2>الأخبار <em>والإعلانات</em></h2></div><span className="muted-note">ستظهر المنشورات المعتمدة هنا بعد تفعيل لوحة الإدارة.</span></div>
          <div className="news-grid">{news.map((item) => <article className="news-card" key={item.title}><div className="news-top"><span className="news-icon"><item.icon size={22}/></span><span className="tag">{item.tag}</span></div><small>{item.date}</small><h3>{item.title}</h3><p>{item.desc}</p><a href="#login" onClick={(e) => {e.preventDefault(); setLoginOpen(true);}}>الدخول للمنصة <ArrowLeft size={15}/></a></article>)}</div>
        </div>
      </section>

      <section className="section events-section" id="events">
        <div className="container events-banner"><div><span className="kicker light">الحياة المدرسية</span><h2>التعلم يمتد إلى ما<br/>بعد الفصل الدراسي.</h2><p>تابع الأنشطة والفعاليات والمسابقات المدرسية، وكن جزءًا من مجتمع مدرستك.</p><button className="gold-btn" onClick={() => setLoginOpen(true)}>اكتشف الأنشطة <ArrowLeft size={16}/></button></div><div className="events-art"><div className="art-circle"><GraduationCap size={76}/></div><div className="art-line"></div><span className="art-dot dot-one"></span><span className="art-dot dot-two"></span></div></div>
      </section>

      <section className="section portal-section">
        <div className="container portal-grid">
          <div><span className="kicker">مساحتك الخاصة</span><h2>بوابتك إلى<br/><em>يوم دراسي أفضل.</em></h2><p>سجّل الدخول للوصول إلى الخدمات المخصصة لحسابك، سواء كنت طالبًا أو معلمًا أو من فريق الإدارة.</p></div>
          <div className="portal-options"><button onClick={() => {setRole("student");setLoginOpen(true)}}><span><GraduationCap/></span><b>بوابة الطالب</b><small>الجداول والواجبات والمحادثات</small><ArrowLeft/></button><button onClick={() => {setRole("teacher");setLoginOpen(true)}}><span><BookOpen/></span><b>بوابة المعلم</b><small>الفصول والواجبات والإعلانات</small><ArrowLeft/></button><button onClick={() => {setRole("admin");setLoginOpen(true)}}><span><ShieldCheck/></span><b>بوابة الإدارة</b><small>إدارة المنصة ومتابعة الخدمات</small><ArrowLeft/></button></div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark"><School size={25}/></span><span><b>مدرستي</b><small>MADRASATI</small></span></a><p>مدرستي.. معًا نصنع مستقبلًا أفضل.<br/>المنصة الرقمية لمدرسة بهتيم الثانوية بنين.</p></div><div><h4>روابط سريعة</h4><a href="#about">عن المدرسة</a><a href="#news">الأخبار والإعلانات</a><a href="#learning">المناهج الدراسية</a><a href="#events">الأنشطة والفعاليات</a></div><div><h4>معلومات المدرسة</h4><p><MapPin size={16}/> إدارة شرق شبرا الخيمة التعليمية</p><p><ShieldCheck size={16}/> مدير المدرسة: الأستاذ مجدي علي حسن</p><p><Mail size={16}/> تُضاف بيانات التواصل الرسمية بعد اعتمادها</p></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} MADRASATI. جميع الحقوق محفوظة.</span><span>مدرسة بهتيم الثانوية بنين</span></div>
      </footer>

      {loginOpen && <div className="modal-backdrop" onMouseDown={(e) => {if(e.target === e.currentTarget) setLoginOpen(false)}}><div className="login-modal"><button className="modal-close" onClick={() => {setLoginOpen(false);setNotice("")}} aria-label="إغلاق"><X/></button><div className="modal-logo"><School/></div><span className="kicker">مرحبًا بعودتك</span><h2>تسجيل الدخول</h2><p className="modal-desc">اختر نوع حسابك ثم أدخل بيانات الدخول.</p><div className="role-tabs"><button className={role==="student"?"active":""} onClick={()=>setRole("student")}><GraduationCap size={17}/> طالب</button><button className={role==="teacher"?"active":""} onClick={()=>setRole("teacher")}><BookOpen size={17}/> معلم</button><button className={role==="admin"?"active":""} onClick={()=>setRole("admin")}><ShieldCheck size={17}/> إداري</button></div><form onSubmit={submitLogin}><label>البريد الإلكتروني أو اسم المستخدم</label><input value={username} onChange={e=>setUsername(e.target.value)} required placeholder="أدخل اسم المستخدم أو البريد الإلكتروني"/><label>كلمة المرور</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="أدخل كلمة المرور"/><div className="form-row"><label className="remember"><input type="checkbox"/> تذكرني</label><button type="button" className="forgot" onClick={()=>setNotice("لطلب إعادة تعيين كلمة المرور، تواصل مع إدارة المدرسة بعد تفعيل نظام الحسابات.")}>نسيت كلمة المرور؟</button></div><button className="submit-btn" type="submit">تسجيل الدخول <ArrowLeft size={17}/></button>{notice && <div className="notice">{notice}</div>}</form><small className="privacy-note"><ShieldCheck size={14}/> الدخول مخصص للحسابات المعتمدة من المدرسة.</small></div></div>}
    </main>
  );
}
