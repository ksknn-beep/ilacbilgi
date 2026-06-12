import type { Drug } from "@/lib/mockDrugs";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
    >
      <h3 className="font-semibold text-base mb-4" style={{ color: "var(--navy)" }}>{title}</h3>
      {children}
    </div>
  );
}

const severityMap = {
  majör: { bg: "#FEE9E9", text: "#C0392B", border: "#F5B7B1", label: "Majör" },
  orta: { bg: "#FEF3E2", text: "#D35400", border: "#FAD7A0", label: "Orta" },
  minör: { bg: "#EAF5EA", text: "#1E7A1E", border: "#B8E0B8", label: "Minör" },
};

export default function ProspectusTab({ drug }: { drug: Drug }) {
  const p = drug.prospectus;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Description — full width */}
      <div className="lg:col-span-3">
        <Card title="İlaç Hakkında">
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {p.description}
          </p>
        </Card>
      </div>

      {/* Pharmacokinetics */}
      <div className="lg:col-span-2">
        <Card title="Farmakokinetik">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Emilim", value: p.pharmacokinetics.absorption },
              { label: "Dağılım", value: p.pharmacokinetics.distribution },
              { label: "Metabolizma", value: p.pharmacokinetics.metabolism },
              { label: "Eliminasyon", value: p.pharmacokinetics.elimination },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs font-semibold mb-1.5" style={{ color: "var(--teal-dark)" }}>
                  {item.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div
            className="mt-4 pt-4 flex items-center gap-3"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div
              className="px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: "rgba(0,201,167,0.1)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
            >
              Yarı Ömür: {p.pharmacokinetics.halfLife}
            </div>
          </div>
        </Card>
      </div>

      {/* Storage */}
      <div>
        <Card title="Saklama & Raf Ömrü">
          <div className="flex flex-col gap-3">
            <div
              className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: "rgba(11,79,108,0.05)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--navy)", flexShrink: 0, marginTop: 1 }}>
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{p.storage}</p>
            </div>
            <div
              className="flex items-center justify-between p-3 rounded-xl"
              style={{ background: "rgba(0,201,167,0.06)", border: "1px solid rgba(0,201,167,0.15)" }}
            >
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Raf Ömrü</span>
              <span className="text-sm font-bold" style={{ color: "var(--teal-dark)" }}>{p.shelfLife}</span>
            </div>
          </div>
        </Card>

        {/* Interactions summary */}
        <div className="mt-5">
          <Card title="Önemli Etkileşimler">
            <div className="flex flex-col gap-2">
              {p.interactions.map((i) => {
                const s = severityMap[i.severity];
                return (
                  <div key={i.drug} className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{i.drug}</span>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
                    >
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs mt-3" style={{ color: "var(--text-muted)" }}>
              Tüm etkileşimler için &ldquo;Doz &amp; Kullanım&rdquo; sekmesine bakınız.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
