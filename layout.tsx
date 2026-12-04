import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مدرستي | مدرسة بهتيم الثانوية بنين",
  description: "مدرستي — معًا نصنع مستقبلًا أفضل. المنصة الرقمية لمدرسة بهتيم الثانوية بنين.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
