import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TinyBoard — 링크와 메모를 예쁘게 정리하세요",
    template: "%s | TinyBoard",
  },
  description:
    "링크, 메모, 이미지를 미니 캔버스 보드에 자유롭게 배치하고 공유하는 웹앱. 가입 없이 무료로 시작하세요.",
  openGraph: {
    title: "TinyBoard — 링크와 메모를 예쁘게 정리하세요",
    description:
      "붙여넣고, 배치하고, 공유하세요. 정리가 즐거워지는 미니 캔버스.",
    siteName: "TinyBoard",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "TinyBoard",
    description:
      "링크, 메모, 이미지를 미니 캔버스 보드에 자유롭게 배치하고 공유하세요.",
  },
  metadataBase: new URL("https://tinyboard.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
