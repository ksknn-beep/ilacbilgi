import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InteractionChecker from "@/components/interaction/InteractionChecker";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İlaç Etkileşim Kontrolü — İlaçBilgi",
  description: "Birden fazla ilacı aynı anda kontrol edin. Risk seviyeleri, mekanizmalar ve klinik öneriler.",
};

export default function EtkilesimPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1" style={{ background: "var(--surface)" }}>
        {/* Page header */}
        <div
          className="relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)",
            paddingTop: "5rem",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 55% 70% at 70% 0%, rgba(0,201,167,0.15) 0%, transparent 55%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
            <div className="flex items-center gap-2 text-xs mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>
              <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
              <span>/</span>
              <span style={{ color: "rgba(255,255,255,0.8)" }}>Etkileşim Kontrolü</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-1">
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
                  style={{
                    background: "rgba(0,201,167,0.15)",
                    border: "1px solid rgba(0,201,167,0.3)",
                    color: "var(--teal-light)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--teal)" }} />
                  8.000+ Etkileşim Çifti
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  İlaç Etkileşim Kontrolü
                </h1>
                <p style={{ color: "rgba(255,255,255,0.65)" }} className="text-sm max-w-xl leading-relaxed">
                  Birden fazla ilacı listeye ekleyin. Olası etkileşimler A–X risk skalasıyla değerlendirilir,
                  mekanizması ve klinik yönetim önerileri detaylıca gösterilir.
                </p>
              </div>
              {/* Risk legend */}
              <div
                className="flex flex-col gap-2 p-4 rounded-2xl flex-shrink-0"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  minWidth: "200px",
                }}
              >
                <p className="text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>
                  RİSK SKALASI
                </p>
                {[
                  { level: "X", label: "Kontrendike", color: "#FF6B6B" },
                  { level: "D", label: "Kaçınılmalı", color: "#FF9F7F" },
                  { level: "C", label: "İzleme Gerekli", color: "#FFD166" },
                  { level: "B", label: "Minimal Risk", color: "#6BCB77" },
                  { level: "A", label: "Etkileşim Yok", color: "#4FC3F7" },
                ].map((r) => (
                  <div key={r.level} className="flex items-center gap-2">
                    <span
                      className="w-6 h-5 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: r.color + "30", color: r.color, border: `1px solid ${r.color}50` }}
                    >
                      {r.level}
                    </span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{r.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <svg viewBox="0 0 1440 36" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
            <path d="M0,22 C480,44 960,0 1440,22 L1440,36 L0,36 Z" fill="var(--surface)" />
          </svg>
        </div>

        <InteractionChecker />
      </main>
      <Footer />
    </>
  );
}
