import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActiveIngredientSearch from "@/components/active-ingredient/ActiveIngredientSearch";

export const metadata: Metadata = {
  title: "Etken Madde Arama — İlaçBilgi",
  description: "Etken madde adı, farmakolojik sınıf veya ATC koduna göre ilaç bileşenlerini araştırın.",
};

export default function EtkenMaddePage() {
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
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                </svg>
              </div>
              <div>
                <nav className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Ana Sayfa / <span style={{ color: "var(--teal)" }}>Etken Madde</span>
                </nav>
                <h1 className="text-2xl font-bold text-white">Etken Madde Arama</h1>
              </div>
            </div>
            <p className="text-sm max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", marginLeft: "3.5rem" }}>
              Farmakolojik etki mekanizması, endikasyonlar, yan etkiler ve bu etken maddeyi içeren ilaçlar hakkında detaylı bilgiye ulaşın.
            </p>

            <div className="flex flex-wrap gap-4 mt-6 ml-14">
              {[
                { label: "8.400+", sub: "Etken madde" },
                { label: "15.000+", sub: "Bağlantılı ürün" },
                { label: "TİTCK", sub: "Onaylı veri" },
              ].map((s) => (
                <div key={s.label} className="px-4 py-2 rounded-xl" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <span className="font-bold text-white">{s.label}</span>
                  <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.5)" }}>{s.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ActiveIngredientSearch />
      </main>
      <Footer />
    </div>
  );
}
