import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-noto-thai",
});

export const metadata: Metadata = {
  title: "TWZ Corporation - Smart Phone for Everyone",
  description:
    "TWZ Corporation Public Company Limited — ผู้จัดจำหน่ายสมาร์ทโฟนและอุปกรณ์สื่อสารครบวงจร",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${notoSansThai.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-noto-thai)]">
        {children}
      </body>
    </html>
  );
}
