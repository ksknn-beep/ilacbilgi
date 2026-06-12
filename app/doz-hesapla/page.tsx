import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DoseCalculator from "@/components/dosing/DoseCalculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doz Hesaplama — İlaçBilgi",
  description: "Pediatrik ve yetişkin doz hesaplayıcı. Kilo bazlı, yaşa göre otomatik hesaplama.",
};

export default function DozHesaplaPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1" style={{ background: "var(--surface)" }}>
        {/* Header */}
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)",
            paddingTop: "5rem",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 50% 60% at 80% 20%, rgba(0,201,167,0.15) 0%, transparent 55%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
            <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>
              <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
              <span>/</span>
              <span style={{ color: "rgba(255,255,255,0.8)" }}>Doz Hesaplama</span>
            </nav>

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
                  Pediatrik & Yetişkin
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Doz Hesaplama
                </h1>
                <p style={{ color: "rgba(255,255,255,0.65)" }} className="text-sm max-w-xl leading-relaxed">
                  İlaç seçin, hasta bilgilerini girin. Kilo bazlı pediatrik ve yetişkin dozlar
                  otomatik hesaplanır; maksimum doz sınırları ve özel uyarılar gösterilir.
                </p>
              </div>

              {/* Quick stat cards */}
              <div className="flex gap-3 flex-shrink-0">
                {[
                  { value: "6", label: "İlaç Protokolü" },
                  { value: "Kilo", label: "Bazlı Hesap" },
                  { value: "TİTCK", label: "Onaylı Dozlar" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="px-4 py-3 rounded-xl text-center"
                    style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                  >
                    <p className="text-base font-bold text-white">{s.value}</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <svg viewBox="0 0 1440 36" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
            <path d="M0,22 C480,44 960,0 1440,22 L1440,36 L0,36 Z" fill="var(--surface)" />
          </svg>
        </div>

        <DoseCalculator />
      </main>
      <Footer />
    </>
  );
}
