
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.replace("/login");
      } else {
        setUser(currentUser);
      }
      setChecking(false);
    });

    return () => unsubscribe();
  }, [router]);

  async function handleLogout() {
    await signOut(auth);
    router.replace("/login");
  }

  if (checking) {
    return (
      <main dir="rtl" style={pageStyle}>
        جارٍ التحقق من الحساب...
      </main>
    );
  }

  if (!user) return null;

  return (
    <main dir="rtl" style={pageStyle}>
      <header style={headerStyle}>
        <div>
          <h1 style={{ margin: 0 }}>مدرستي</h1>
          <p style={{ margin: "6px 0 0", color: "#dce9e4" }}>
            منصة مدرسة بهتيم الثانوية بنين
          </p>
        </div>

        <button onClick={handleLogout} style={logoutStyle}>
          تسجيل الخروج
        </button>
      </header>

      <section style={{ maxWidth: 1100, margin: "35px auto", padding: 20 }}>
        <div style={welcomeStyle}>
          <h2>أهلًا بك في منصة مدرستي</h2>
          <p>تم تسجيل الدخول بنجاح.</p>
          <p style={{ overflowWrap: "anywhere" }}>
            البريد الإلكتروني: {user.email}
          </p>
        </div>

        <h2 style={{ color: "#173f38", marginTop: 35 }}>
          خدمات المنصة
        </h2>

        <div style={gridStyle}>
          {[
            ["📢", "الأخبار والإعلانات", "تابع آخر أخبار المدرسة"],
            ["📅", "الجدول الدراسي", "اطلع على جدول الحصص"],
            ["📝", "الواجبات", "تابع واجباتك الدراسية"],
            ["💬", "المجتمع المدرسي", "تواصل داخل مجموعات المدرسة"],
            ["🎓", "الأنشطة والفعاليات", "اكتشف الأنشطة المدرسية"],
            ["👤", "الملف الشخصي", "بيانات حسابك"]
          ].map(([icon, title, description]) => (
            <article key={title} style={cardStyle}>
              <div style={{ fontSize: 30 }}>{icon}</div>
              <h3 style={{ color: "#173f38" }}>{title}</h3>
              <p style={{ color: "#777", fontSize: 14 }}>{description}</p>
              <span style={{ color: "#9a7b3d", fontSize: 12 }}>
                قريبًا
              </span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#f3f5f2",
  color: "#24352f",
  fontFamily: "Cairo, sans-serif"
};

const headerStyle = {
  background: "#173f38",
  color: "#fff",
  padding: "22px 5%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap" as const,
  gap: 15
};

const logoutStyle = {
  background: "#fff",
  color: "#173f38",
  border: "none",
  borderRadius: 9,
  padding: "11px 20px",
  cursor: "pointer",
  fontWeight: "bold" as const
};

const welcomeStyle = {
  background: "#fff",
  padding: 25,
  borderRadius: 16,
  borderRight: "5px solid #b69a5a"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 18
};

const cardStyle = {
  background: "#fff",
  padding: 22,
  borderRadius: 15,
  border: "1px solid #e8ece8"
};
