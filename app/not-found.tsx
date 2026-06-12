import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface)" }}>
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-md">
          {/* 404 graphic */}
          <div className="relative mb-8 select-none">
            <div
              className="text-[9rem] font-black leading-none"
              style={{
                background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              404
            </div>
            <div
              className="absolute inset-0 blur-3xl opacity-10 rounded-full"
              style={{ background: "var(--teal)" }}
            />
          </div>

          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))", boxShadow: "0 8px 32px rgba(11,79,108,0.25)" }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              <line x1="11" y1="8" x2="11" y2="12" /><line x1="11" y1="16" x2="11.01" y2="16" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold mb-3" style={{ color: "var(--navy)" }}>Sayfa Bulunamadı</h1>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
            Aradığınız sayfa taşınmış, silinmiş ya da hiç var olmamış olabilir. İlaç aramak için ana sayfaya dönebilirsiniz.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))", boxShadow: "0 3px 16px rgba(11,79,108,0.3)" }}
            >
              Ana Sayfaya Dön
            </Link>
            <Link
              href="/ilac-sorgula"
              className="px-6 py-3 rounded-xl text-sm font-bold transition-all hover:bg-slate-100"
              style={{ border: "1.5px solid var(--border)", color: "var(--navy)" }}
            >
              İlaç Ara
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              { label: "Etkileşim Kontrolü", href: "/etkilesim" },
              { label: "Doz Hesaplama", href: "/doz-hesapla" },
              { label: "SGK Sorgulama", href: "/sgk" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{ background: "rgba(11,79,108,0.07)", color: "var(--navy)", border: "1px solid rgba(11,79,108,0.12)" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
