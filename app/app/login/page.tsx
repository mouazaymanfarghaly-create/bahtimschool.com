
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.push("/dashboard");
    } catch {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة، أو الحساب غير موجود.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f3f5f2", fontFamily: "Cairo, sans-serif" }}>
      <section style={{ width: "100%", maxWidth: 430, background: "#fff", padding: 36, borderRadius: 20, boxShadow: "0 12px 40px rgba(20,45,40,.08)" }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ fontSize: 38 }}>🏫</div>
          <h1 style={{ color: "#173f38", fontSize: 28 }}>مدرستي</h1>
          <p style={{ color: "#777" }}>منصة مدرسة بهتيم الثانوية بنين</p>
        </div>

        <h2 style={{ color: "#173f38" }}>تسجيل الدخول</h2>
        <p style={{ color: "#777", fontSize: 14 }}>أدخل بيانات حسابك للوصول إلى المنصة</p>

        <form onSubmit={handleLogin}>
          <label>البريد الإلكتروني</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            autoComplete="username"
            style={inputStyle}
          />

          <label style={{ display: "block", marginTop: 18 }}>كلمة المرور</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="أدخل كلمة المرور"
            autoComplete="current-password"
            style={inputStyle}
          />

          {error && <p style={{ color: "#c0392b", fontSize: 14 }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: 24,
              padding: 14,
              border: "none",
              borderRadius: 10,
              background: "#173f38",
              color: "#fff",
              fontSize: 16,
              fontWeight: "bold",
              cursor: loading ? "wait" : "pointer"
            }}
          >
            {loading ? "جارٍ تسجيل الدخول..." : "دخول إلى المنصة"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#999", fontSize: 12, marginTop: 25 }}>
          © مدرستي - مدرسة بهتيم الثانوية بنين
        </p>
      </section>
    </main>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 13,
  marginTop: 8,
  border: "1px solid #ddd",
  borderRadius: 9,
  fontSize: 15,
  boxSizing: "border-box" as const,
  background: "#fff",
  color: "#222"
};
