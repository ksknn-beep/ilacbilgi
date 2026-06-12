import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ATCBrowser from "@/components/atc/ATCBrowser";

export const metadata: Metadata = {
  title: "ATC Kodu Sınıflandırması — İlaçBilgi",
  description: "WHO Anatomik Terapötik Kimyasal sınıflandırma sistemi. Terapötik gruplara ve ATC kodlarına göre ilaçları keşfedin.",
};

export default function ATCPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface)" }}>
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Header */}
        <div style={{ background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(0,201,167,0.15)", border: "1px solid rgba(0,201,167,0.3)" }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
                </svg>
              </div>
              <div>
                <nav className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Ana Sayfa / <span style={{ color: "var(--teal)" }}>ATC Kodu</span>
                </nav>
                <h1 className="text-2xl font-bold text-white">ATC Sınıflandırması</h1>
              </div>
            </div>
            <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", marginLeft: "3.5rem" }}>
              WHO tarafından geliştirilen Anatomik Terapötik Kimyasal sınıflandırma sisteminde 5 düzeyli hiyerarşik ağacı keşfedin.
            </p>

            <div className="flex flex-wrap gap-3 mt-6 ml-14">
              {[
                { label: "5 Düzey", sub: "Hiyerarşi" },
                { label: "14 Ana Grup", sub: "Anatomik sınıf" },
                { code: "J01CA04", sub: "Örnek kod" },
              ].map((s) => (
                <div key={s.label ?? s.code} className="px-4 py-2 rounded-xl flex items-center gap-2" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <span className="font-bold text-white font-mono">{s.label ?? s.code}</span>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{s.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ATCBrowser />
      </main>
      <Footer />
    </div>
  );
}
