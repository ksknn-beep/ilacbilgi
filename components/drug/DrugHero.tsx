import type { Drug } from "@/lib/mockDrugs";

const prescriptionColors: Record<string, { bg: string; text: string; border: string }> = {
  Normal: { bg: "#EAF5EA", text: "#1E7A1E", border: "#B8E0B8" },
  Kırmızı: { bg: "#FEE9E9", text: "#C0392B", border: "#F5B7B1" },
  Turuncu: { bg: "#FEF3E2", text: "#D35400", border: "#FAD7A0" },
  Yeşil: { bg: "#E3F5EF", text: "#1A7A5E", border: "#A9DFBF" },
  Mor: { bg: "#F0EAF8", text: "#6C3483", border: "#D7BDE2" },
};

const statusLabels = {
  aktif: { label: "Aktif", color: "#00A98A" },
  pasif: { label: "Pasif", color: "#8FA5B0" },
  askıda: { label: "Askıda", color: "#E67E22" },
};

export default function DrugHero({ drug }: { drug: Drug }) {
  const rx = prescriptionColors[drug.prescriptionType];
  const st = statusLabels[drug.status];

  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 55%, var(--navy-light) 100%)",
        paddingTop: "5rem",
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 80% at 80% 20%, rgba(0,201,167,0.13) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
          <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
          <span>/</span>
          <a href="/ilac-sorgula" className="hover:text-white transition-colors">İlaç Sorgula</a>
          <span>/</span>
          <span style={{ color: "rgba(255,255,255,0.8)" }}>{drug.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Main info */}
          <div className="flex-1">
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: st.color + "25", color: st.color, border: `1px solid ${st.color}40` }}
              >
                ● {st.label}
              </span>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: rx.bg, color: rx.text, border: `1px solid ${rx.border}` }}
              >
                {drug.prescriptionType} Reçete
              </span>
              {drug.sgk && (
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(0,201,167,0.15)",
                    color: "var(--teal-light)",
                    border: "1px solid rgba(0,201,167,0.3)",
                  }}
                >
                  SGK Geri Ödeme ✓
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-snug">
              {drug.name}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)" }} className="text-base mb-6">
              {drug.genericName}
            </p>

            {/* Key meta grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "ATC Kodu", value: drug.atcCode },
                { label: "Firma", value: drug.manufacturer.split(" ").slice(0, 2).join(" ") },
                { label: "Form", value: drug.form },
                { label: "Güç", value: drug.strength },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl px-4 py-3"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <p className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-white truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Side card */}
          <div
            className="w-full lg:w-72 rounded-2xl p-5 flex-shrink-0"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
            }}
          >
            <p className="text-xs font-semibold mb-3" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em" }}>
              HIZLI BİLGİ
            </p>
            {[
              { label: "Barkod", value: drug.barcode },
              { label: "Üretim Ülkesi", value: drug.country },
              { label: "Terapötik Sınıf", value: drug.therapeuticClass },
              { label: "Raf Ömrü", value: drug.prospectus.shelfLife },
              ...(drug.sgkCode ? [{ label: "SGK Kodu", value: drug.sgkCode }] : []),
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-start py-2 text-xs"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
              >
                <span style={{ color: "rgba(255,255,255,0.45)" }}>{item.label}</span>
                <span className="text-white font-medium text-right ml-3 max-w-[55%]">{item.value}</span>
              </div>
            ))}

            <button
              className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{
                background: "var(--teal)",
                color: "white",
                boxShadow: "0 2px 12px rgba(0,201,167,0.35)",
              }}
            >
              Prospektüsü İndir (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Wave */}
      <svg viewBox="0 0 1440 36" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
        <path d="M0,22 C480,44 960,0 1440,22 L1440,36 L0,36 Z" fill="var(--surface)" />
      </svg>
    </div>
  );
}
