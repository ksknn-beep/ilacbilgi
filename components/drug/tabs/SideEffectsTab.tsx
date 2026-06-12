import type { Drug } from "@/lib/mockDrugs";

interface FrequencyGroup {
  key: keyof Drug["prospectus"]["sideEffects"];
  label: string;
  freq: string;
  bg: string;
  text: string;
  border: string;
  dotColor: string;
}

const groups: FrequencyGroup[] = [
  { key: "veryCommon", label: "Çok Yaygın", freq: "≥1/10", bg: "#FEE9E9", text: "#C0392B", border: "#F5B7B1", dotColor: "#E74C3C" },
  { key: "common", label: "Yaygın", freq: "≥1/100", bg: "#FEF3E2", text: "#D35400", border: "#FAD7A0", dotColor: "#E67E22" },
  { key: "uncommon", label: "Yaygın Olmayan", freq: "≥1/1000", bg: "#FEF9E2", text: "#9A7D0A", border: "#F7DC6F", dotColor: "#F1C40F" },
  { key: "rare", label: "Nadir", freq: "<1/1000", bg: "#EAF5EA", text: "#1E7A1E", border: "#B8E0B8", dotColor: "#27AE60" },
];

export default function SideEffectsTab({ drug }: { drug: Drug }) {
  const se = drug.prospectus.sideEffects;
  const total = [...se.veryCommon, ...se.common, ...se.uncommon, ...se.rare].length;

  return (
    <div>
      {/* Summary bar */}
      <div
        className="rounded-2xl p-5 mb-5 flex flex-wrap gap-4 items-center"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Toplam yan etki</p>
          <p className="text-2xl font-bold" style={{ color: "var(--navy)" }}>{total}</p>
        </div>
        <div className="flex-1 flex flex-wrap gap-3">
          {groups.map((g) => (
            <div key={g.key} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: g.dotColor }} />
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                <span className="font-semibold">{se[g.key].length}</span> {g.label}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          WHO frekans sınıflamasına göre
        </p>
      </div>

      {/* Frequency groups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {groups.map((g) => {
          const items = se[g.key];
          if (items.length === 0) return null;
          return (
            <div
              key={g.key}
              className="rounded-2xl p-5"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.dotColor }} />
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{g.label}</span>
                </div>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: g.bg, color: g.text, border: `1px solid ${g.border}` }}
                >
                  {g.freq}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium"
                    style={{ background: g.bg, color: g.text, border: `1px solid ${g.border}` }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div
        className="mt-5 p-4 rounded-xl flex gap-3"
        style={{ background: "rgba(11,79,108,0.05)", border: "1px solid rgba(11,79,108,0.1)" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--navy)", flexShrink: 0, marginTop: 1 }}>
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Yan etki sıklıkları klinik çalışma verileri ve farmakovijilans raporlarına dayanmaktadır.
          Herhangi bir yan etki şüphesi için sağlık kuruluşuna başvurunuz ve{" "}
          <span className="font-semibold">TİTCK TÜFAM</span>&apos;a bildirim yapınız.
        </p>
      </div>
    </div>
  );
}
