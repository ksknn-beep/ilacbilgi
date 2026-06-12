import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "İlaç Bilgi — Türkiye'nin İlaç Bilgi Platformu",
  description:
    "İlaç etkileşimleri, prospektüs bilgileri, doz hesaplama ve daha fazlası. Sağlık profesyonelleri için güvenilir ilaç bilgi platformu.",
  keywords: "ilaç, prospektüs, etkileşim, doz hesaplama, Türkiye ilaç",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
