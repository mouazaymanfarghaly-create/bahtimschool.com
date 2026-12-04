
"use client";

import { useState } from "react";

export default function Home() {
  const [loginOpen, setLoginOpen] = useState(false);

  const quickLinks = [
    { icon: "📚", title: "المناهج الدراسية", desc: "المواد والمقررات الدراسية", href: "#curricula" },
    { icon: "📅", title: "الجداول الدراسية", desc: "مواعيد الحصص والامتحانات", href: "#schedule" },
    { icon: "📰", title: "أخبار المدرسة", desc: "آخر الأخبار والإعلانات", href: "#news" },
    { icon: "🏆", title: "الأنشطة الطلابية", desc: "المواهب والفعاليات والمسابقات", href: "#activities" },
    { icon: "📝", title: "الواجبات", desc: "متابعة الواجبات والتكليفات", href: "#curricula" },
    { icon: "💬", title: "المجتمع المدرسي", desc: "مساحة للتواصل والتعاون", href: "#community" }
  ];

  const news = [
    {
      date: "إعلانات المدرسة",
      title: "مرحبًا بكم في منصة مدرستي الرقمية",
      desc: "منصة موحدة لمتابعة أخبار المدرسة والمعلومات التعليمية والخدمات الطلابية.",
      icon: "🏫"
    },
    {
      date: "التعليم والتعلم",
      title: "المناهج والمواد الدراسية",
      desc: "تابعوا المعلومات والموارد التعليمية الخاصة بالمرحلة الثانوية.",
      icon: "📖"
    },
    {
      date: "الأنشطة",
      title: "الأنشطة والفعاليات المدرسية",
      desc: "مساحة لعرض الفعاليات والأنشطة والمبادرات الطلابية.",
      icon: "🎓"
    }
  ];

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <span className="brand-mark">م</span>
            <span>مدرستي</span>
          </a>

          <nav className="nav-links">
            <a href="#">الرئيسية</a>
            <a href="#about">عن المدرسة</a>
            <a href="#news">الأخبار</a>
            <a href="#curricula">المناهج</a>
            <a href="#activities">الأنشطة</a>
            <a href="#contact">تواصل معنا</a>
          </nav>

          <button
            className="primary-button"
            onClick={() => setLoginOpen(true)}
          >
            تسجيل الدخول
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-content">
          <div>
            <span style={{
              color: "#e1c47d",
              fontWeight: 800,
              fontSize: 14
            }}>
              منصة مدرسة بهتيم الثانوية بنين
            </span>

            <h1>
              التعليم يصنع <span>المستقبل</span>
              <br />
              ومدرستي تبدأ من هنا
            </h1>

            <p>
              مرحبًا بكم في المنصة الرقمية لمدرسة بهتيم الثانوية بنين.
              مساحة تجمع الطلاب والمعلمين والإدارة في تجربة تعليمية
              أكثر تنظيمًا وتواصلًا.
            </p>

            <div className="hero-actions">
              <a href="#about" className="primary-button">
                اكتشف المدرسة
              </a>
              <button
                className="secondary-button"
                onClick={() => setLoginOpen(true)}
              >
                بوابة الطلاب والمعلمين
              </button>
            </div>
          </div>

          <div>
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1100"
              alt="مبنى تعليمي"
            />
          </div>
        </div>
      </section>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <strong>مدرستي</strong>
            <span>منصة تعليمية رقمية</span>
          </div>
          <div className="stat-card">
            <strong>تعليم</strong>
            <span>معرفة ومهارات ومستقبل</span>
          </div>
          <div className="stat-card">
            <strong>تواصل</strong>
            <span>مجتمع مدرسي متكامل</span>
          </div>
        </div>
      </div>

      <section className="section" id="about">
        <div className="container">
          <div className="about-box">
            <div>
              <span style={{ color: "#b18e47", fontWeight: 800 }}>
                من نحن
              </span>
              <h2 className="section-title">
                مدرسة بهتيم الثانوية بنين
              </h2>
              <p className="section-description">
                مؤسسة تعليمية تسعى إلى توفير بيئة تعليمية تساعد الطلاب
                على التعلم والتطور واكتشاف قدراتهم، مع الاهتمام بالعلم
                والقيم والأنشطة وبناء الشخصية.
              </p>
              <p>
                تتبع المدرسة إدارة شرق شبرا الخيمة التعليمية،
                وتهدف المنصة إلى تسهيل الوصول إلى المعلومات
                والخدمات المدرسية وتعزيز التواصل بين عناصر
                المجتمع المدرسي.
              </p>
              <p style={{ marginTop: 15, fontWeight: 800, color: "#174b43" }}>
                مدير المدرسة: الأستاذ مجدي علي حسن
              </p>
            </div>

            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000"
              alt="بيئة تعليمية"
            />
          </div>
        </div>
      </section>

      <section className="section" id="curricula" style={{ background: "#eef1eb" }}>
        <div className="container">
          <h2 className="section-title">الخدمات التعليمية</h2>
          <p className="section-description">
            كل ما يحتاجه الطالب في مكان واحد.
          </p>

          <div className="cards-grid">
            {quickLinks.map((item) => (
              <a href={item.href} className="info-card" key={item.title}>
                <div className="card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="news">
        <div className="container">
          <h2 className="section-title">آخر الأخبار والإعلانات</h2>
          <p className="section-description">
            تابع أحدث المستجدات والموضوعات المتعلقة بالمدرسة.
          </p>

          <div className="cards-grid">
            {news.map((item) => (
              <article className="info-card" key={item.title}>
                <div className="card-icon">{item.icon}</div>
                <span className="news-date">{item.date}</span>
                <h3 style={{ marginTop: 10 }}>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="activities" style={{ background: "#eef1eb" }}>
        <div className="container">
          <h2 className="section-title">الأنشطة المدرسية</h2>
          <p className="section-description">
            المدرسة ليست فصولًا وكتبًا فقط، بل مساحة للإبداع واكتشاف المواهب.
          </p>

          <div className="cards-grid">
            <div className="info-card">
              <div className="card-icon">⚽</div>
              <h3>الأنشطة الرياضية</h3>
              <p>تنمية المهارات الرياضية والعمل الجماعي والروح الإيجابية.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🎨</div>
              <h3>الأنشطة الفنية</h3>
              <p>تشجيع الإبداع والتعبير الفني واكتشاف المواهب.</p>
            </div>
            <div className="info-card">
              <div className="card-icon">🔬</div>
              <h3>الأنشطة العلمية</h3>
              <p>دعم التفكير والبحث والتجربة والابتكار.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="schedule">
        <div className="container">
          <div className="about-box">
            <div>
              <h2 className="section-title">بوابتك إلى الحياة المدرسية</h2>
              <p className="section-description">
                نعمل على توفير مساحة رقمية منظمة للطلاب والمعلمين
                والإدارة، للوصول إلى الخدمات التعليمية ومتابعة
                المستجدات المدرسية.
              </p>
              <button
                className="primary-button"
                onClick={() => setLoginOpen(true)}
              >
                الدخول إلى المنصة
              </button>
            </div>
            <div style={{
              background: "#e8f0eb",
              borderRadius: 16,
              padding: 35,
              textAlign: "center"
            }}>
              <div style={{ fontSize: 65 }}>🎓</div>
              <h3 style={{ color: "#174b43", fontSize: 23 }}>
                تعلم، شارك، تطور
              </h3>
              <p>مستقبلك يبدأ بخطوة.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="community" style={{ background: "#eef1eb" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 className="section-title">مجتمع مدرسي واحد</h2>
          <p className="section-description">
            نطمح إلى بناء بيئة رقمية تدعم التواصل والتعاون بين الطلاب
            والمعلمين والإدارة.
          </p>
          <button
            className="primary-button"
            onClick={() => setLoginOpen(true)}
          >
            بوابة الدخول
          </button>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer-inner">
            <div>
              <div className="brand" style={{ color: "white" }}>
                <span className="brand-mark" style={{ background: "#c6a45b" }}>م</span>
                <span>مدرستي</span>
              </div>
              <p style={{ marginTop: 15 }}>
                المنصة الرقمية لمدرسة بهتيم الثانوية بنين.
              </p>
            </div>

            <div>
              <h3 style={{ marginBottom: 12 }}>روابط سريعة</h3>
              <p><a href="#about">عن المدرسة</a></p>
              <p><a href="#news">الأخبار والإعلانات</a></p>
              <p><a href="#curricula">الخدمات التعليمية</a></p>
            </div>

            <div>
              <h3 style={{ marginBottom: 12 }}>بيانات المدرسة</h3>
              <p>مدرسة بهتيم الثانوية بنين</p>
              <p>إدارة شرق شبرا الخيمة التعليمية</p>
            </div>
          </div>

          <div className="footer-bottom">
            جميع الحقوق محفوظة © {new Date().getFullYear()} منصة مدرستي
          </div>
        </div>
      </footer>

      {loginOpen && (
        <div
          onClick={() => setLoginOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(10, 25, 30, 0.72)",
            display: "grid",
            placeItems: "center",
            padding: 20
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              background: "white",
              width: "100%",
              maxWidth: 420,
              borderRadius: 18,
              padding: 30
            }}
          >
            <button
              onClick={() => setLoginOpen(false)}
              style={{
                float: "left",
                border: 0,
                background: "transparent",
                fontSize: 23
              }}
              aria-label="إغلاق"
            >
              ×
            </button>

            <h2 style={{ color: "#142b3b", marginBottom: 8 }}>
              بوابة تسجيل الدخول
            </h2>
            <p style={{ color: "#718078", marginBottom: 20 }}>
              الدخول مخصص للطلاب والمعلمين والإدارة.
            </p>

            <form onSubmit={(event) => {
              event.preventDefault();
              alert("تسجيل الدخول الفعلي لم يتم تفعيله بعد. هذه واجهة أولية فقط.");
            }}>
              <label>اسم المستخدم أو البريد الإلكتروني</label>
              <input
                className="form-control"
                style={{ margin: "8px 0 16px" }}
                type="text"
                placeholder="أدخل بيانات الحساب"
                required
              />

              <label>كلمة المرور</label>
              <input
                className="form-control"
                style={{ margin: "8px 0 18px" }}
                type="password"
                placeholder="أدخل كلمة المرور"
                required
              />

              <button
                type="submit"
                className="primary-button"
                style={{ width: "100%" }}
              >
                تسجيل الدخول
              </button>
            </form>

            <p style={{ fontSize: 12, color: "#718078", marginTop: 15 }}>
              واجهة تسجيل الدخول ظاهرة حاليًا للتصميم فقط؛ سيتم ربطها
              بنظام الحسابات والصلاحيات في مرحلة إعداد قاعدة البيانات.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
