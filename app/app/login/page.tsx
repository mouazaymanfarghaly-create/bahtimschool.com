
"use client";

import { useState, FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setSuccess("تم تسجيل الدخول بنجاح. سيتم تجهيز لوحة التحكم في الخطوة التالية.");
    } catch {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة، أو الحساب غير موجود.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#f3f5f2",
        fontFamily: "Cairo, sans-serif"
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#fff",
          padding: "36px",
          borderRadius: "20px",
          boxShadow: "0 12px 40px rgba(20, 45, 40, 0.08)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "38px", marginBottom: "10px" }}>🏫</div>
          <h1 style={{ color: "#173f38", fontSize: "28px", margin: "0 0 8px" }}>
            مدرستي
          </h1>
          <p style={{ color: "#777", margin: 0 }}>
            منصة مدرسة بهتيم الثانوية بنين
          </p>
        </div>

        <h2 style={{ color: "#173f38", fontSize: "21px", marginBottom: "8px" }}>
          تسجيل الدخول
        </h2>

        <p style={{ color: "#777", fontSize: "14px", marginBottom: "24px" }}>
          أدخل بيانات حسابك للوصول إلى المنصة
        </p>

        <form onSubmit={handleLogin}>
          <label style={{ display: "block", marginBottom: "8px", color: "#333" }}>
            البريد الإلكتروني
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            autoComplete="username"
            style={inputStyle}
          />

          <label style={{ display: "block", margin: "18px 0 8px", color: "#333" }}>
            كلمة المرور
          </label>

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="أدخل كلمة المرور"
            autoComplete="current-password"
            style={inputStyle}
          />

          {error && (
            <p style={{ color: "#c0392b", fontSize: "14px" }}>{error}</p>
          )}

          {success && (
            <p style={{ color: "#18794e", fontSize: "14px" }}>{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "24px",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: loading ? "#78918a" : "#173f38",
              color: "#fff",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: loading ? "wait" : "pointer"
            }}
          >
            {loading ? "جارٍ تسجيل الدخول..." : "دخول إلى المنصة"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#999", fontSize: "12px", marginTop: "25px" }}>
          © مدرستي - مدرسة بهتيم الثانوية بنين
        </p>
      </section>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  border: "1px solid #ddd",
  borderRadius: "9px",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box" as const,
  background: "#fff",
  color: "#222"
};
