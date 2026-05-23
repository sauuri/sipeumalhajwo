import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "쉽게말해줘 — 어려운 말 쉬운 설명 AI",
  description: "계약서, 병원 설명, 전자기기 오류… 어려운 말을 부모님도 이해하는 문장으로 바꿔드려요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
