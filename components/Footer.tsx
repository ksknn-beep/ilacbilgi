import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{
        background: "var(--navy-dark)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                style={{ background: "var(--teal)", color: "white" }}
              >
                İB
              </div>
              <span className="text-white font-semibold text-lg">
                İlaç<span style={{ color: "var(--teal)" }}>Bilgi</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              Türkiye&apos;nin güvenilir ilaç bilgi platformu. TİTCK verileriyle güncel.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: "Araçlar",
              links: [
                { label: "Prospektüs", href: "/prospektus" },
                { label: "Etkileşim Kontrolü", href: "/etkilesim" },
                { label: "Doz Hesapla", href: "/doz-hesapla" },
                { label: "SGK Sorgula", href: "/sgk" },
              ],
            },
            {
              title: "Platform",
              links: [
                { label: "Hakkında", href: "/hakkinda" },
                { label: "Fiyatlandırma", href: "/fiyatlandirma" },
                { label: "API Entegrasyonu", href: "/api" },
                { label: "Blog", href: "/blog" },
              ],
            },
            {
              title: "Yasal",
              links: [
                { label: "Gizlilik Politikası", href: "/gizlilik" },
                { label: "Kullanım Koşulları", href: "/kosullar" },
                { label: "KVKK", href: "/kvkk" },
                { label: "İletişim", href: "/iletisim" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "var(--teal)" }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "rgba(255,255,255,0.5)" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © 2025 İlaçBilgi. Tüm hakları saklıdır.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            Bu platform tıbbi tavsiye yerine geçmez. Tanı ve tedavi için doktorunuza danışın.
          </p>
        </div>
      </div>
    </footer>
  );
}
