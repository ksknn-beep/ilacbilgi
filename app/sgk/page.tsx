import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SGKChecker from "@/components/sgk/SGKChecker";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SGK Geri Ödeme Sorgulama — İlaçBilgi",
  description: "İlaçların SGK geri ödeme durumu, koşulları, reçete türü ve kota bilgilerini sorgulayın.",
};

export default function SGKPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1" style={{ background: "var(--surface)" }}>
        <div
          className="relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)",
            paddingTop: "5rem",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(ellipse 55% 65% at 75% 5%, rgba(0,201,167,0.15) 0%, transparent 55%)" }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
            <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>
              <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
              <span>/</span>
              <span style={{ color: "rgba(255,255,255,0.8)" }}>SGK Geri Ödeme</span>
            </nav>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-1">
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
                  style={{ background: "rgba(0,201,167,0.15)", border: "1px solid rgba(0,201,167,0.3)", color: "var(--teal-light)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--teal)" }} />
                  2025 SGK Bedel Listesi
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">SGK Geri Ödeme Sorgulama</h1>
                <p style={{ color: "rgba(255,255,255,0.65)" }} className="text-sm max-w-xl leading-relaxed">
                  İlaç adı, barkod veya SGK kodu ile sorgulayın. Geri ödeme durumu, hasta katkı payı,
                  rapor koşulları ve terapötik eşdeğerleri görüntüleyin.
                </p>
              </div>
              {/* Status legend */}
              <div
                className="rounded-2xl p-4 flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", minWidth: "220px" }}
              >
                <p className="text-xs font-bold mb-3" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>GERİ ÖDEME TÜRLERİ</p>
                {[
                  { label: "Tam Geri Ödeme", color: "#6BCB77" },
                  { label: "Kısmi Geri Ödeme", color: "#FFD166" },
                  { label: "Koşullu Geri Ödeme", color: "#74B9FF" },
                  { label: "Geri Ödeme Yok", color: "#8FA5B0" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <svg viewBox="0 0 1440 36" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
            <path d="M0,22 C480,44 960,0 1440,22 L1440,36 L0,36 Z" fill="var(--surface)" />
          </svg>
        </div>
        <SGKChecker />
      </main>
      <Footer />
    </>
  );
}
