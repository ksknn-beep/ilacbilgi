"use client";

import Link from "next/link";

interface Tool {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  badge?: string;
  color: string;
}

const tools: Tool[] = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: "İlaç Prospektüsü",
    description: "TİTCK onaylı prospektüs, kullanım talimatı ve bileşen bilgilerine anında erişin.",
    href: "/prospektus",
    color: "#0B4F6C",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9.5 12l2 2 4-4" />
      </svg>
    ),
    title: "Etkileşim Kontrolü",
    description: "Birden fazla ilacın güvenli kombinasyonunu saniyeler içinde analiz edin.",
    href: "/etkilesim",
    badge: "Yeni",
    color: "#00A98A",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9h6M9 12h6M9 15h4" />
      </svg>
    ),
    title: "Doz Hesaplama",
    description: "Yaşa ve kiloya göre pediatrik ve yetişkin doz hesaplamalarını otomatik yapın.",
    href: "/doz-hesapla",
    color: "#1A6A8A",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "Etken Madde Arama",
    description: "Etken maddeye göre tüm jenerik ve orijinal preparatları listeleyin.",
    href: "/etken-madde",
    color: "#0B4F6C",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "ATC Sınıflandırma",
    description: "WHO ATC kodlarına göre ilaç sınıflandırmalarını ve terapötik grupları inceleyin.",
    href: "/atc",
    color: "#00A98A",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
      </svg>
    ),
    title: "SGK Geri Ödeme",
    description: "SGK ödeme durumu, reçete türü ve muafiyet koşullarını sorgulayın.",
    href: "/sgk",
    badge: "Güncel",
    color: "#1A6A8A",
  },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={tool.href}
      className="group relative flex flex-col gap-4 p-6 rounded-2xl transition-all duration-250"
      style={{
        background: "var(--surface-card)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-card)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-hover)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,201,167,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-250"
        style={{ background: `linear-gradient(90deg, var(--teal), ${tool.color})` }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-250 group-hover:scale-110"
        style={{
          background: `linear-gradient(135deg, ${tool.color}15, ${tool.color}08)`,
          color: tool.color,
          border: `1.5px solid ${tool.color}20`,
        }}
      >
        {tool.icon}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1.5">
          <h3
            className="font-semibold text-base"
            style={{ color: "var(--text-primary)" }}
          >
            {tool.title}
          </h3>
          {tool.badge && (
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: "var(--teal-glow)",
                color: "var(--teal-dark)",
                border: "1px solid rgba(0,201,167,0.25)",
              }}
            >
              {tool.badge}
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {tool.description}
        </p>
      </div>

      {/* Arrow */}
      <div
        className="flex items-center gap-1 text-xs font-semibold transition-all duration-200 group-hover:gap-2"
        style={{ color: "var(--teal-dark)" }}
      >
        Kullan
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

export default function ToolsGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p
            className="text-xs font-bold tracking-widest uppercase mb-3"
            style={{ color: "var(--teal-dark)" }}
          >
            Araçlar
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Her İhtiyaç İçin Doğru Araç
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Klinisyenler ve eczacılar için tasarlanmış, kanıta dayalı ilaç bilgi araçları.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <ToolCard key={tool.href} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
