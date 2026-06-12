import type { Drug } from "@/lib/mockDrugs";

const severityMap = {
  majör: { bg: "#FEE9E9", text: "#C0392B", border: "#F5B7B1", label: "Majör" },
  orta: { bg: "#FEF3E2", text: "#D35400", border: "#FAD7A0", label: "Orta" },
  minör: { bg: "#EAF5EA", text: "#1E7A1E", border: "#B8E0B8", label: "Minör" },
};

export default function DosageTab({ drug }: { drug: Drug }) {
  const { dosage, interactions } = drug.prospectus;

  const dosageGroups = [
    { label: "Yetişkin Dozu", icon: "👤", value: dosage.adult, always: true },
    { label: "Pediatrik Doz", icon: "🧒", value: dosage.pediatric, always: false },
    { label: "Yaşlı Hasta", icon: "👴", value: dosage.elderly, always: false },
    { label: "Böbrek Yetmezliği", icon: "⚕️", value: dosage.renal, always: false },
    { label: "Karaciğer Yetmezliği", icon: "⚕️", value: dosage.hepatic, always: false },
  ].filter((g) => g.always || g.value);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Dosage cards */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <div
          className="rounded-2xl p-6"
          style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(11,79,108,0.08)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--navy)" }}>
                <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" />
              </svg>
            </div>
            <h3 className="font-semibold text-base" style={{ color: "var(--navy)" }}>Doz Bilgileri</h3>
          </div>

          <div className="flex flex-col gap-4">
            {dosageGroups.map((g) => (
              <div
                key={g.label}
                className="p-4 rounded-xl"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-bold mb-2 flex items-center gap-1.5" style={{ color: "var(--teal-dark)" }}>
                  <span>{g.icon}</span> {g.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {g.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactions */}
      <div>
        <div
          className="rounded-2xl p-5"
          style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "#FEF3E2" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2.5" strokeLinecap="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h3 className="font-semibold text-sm" style={{ color: "var(--navy)" }}>İlaç Etkileşimleri</h3>
          </div>

          <div className="flex flex-col gap-3">
            {interactions.map((item) => {
              const s = severityMap[item.severity];
              return (
                <div
                  key={item.drug}
                  className="p-3 rounded-xl"
                  style={{ background: s.bg + "88", border: `1px solid ${s.border}` }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold" style={{ color: s.text }}>{item.drug}</span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
                    >
                      {s.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
