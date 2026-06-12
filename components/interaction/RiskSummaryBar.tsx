import type { Interaction, RiskLevel } from "@/lib/mockInteractions";
import { RISK_META } from "@/lib/mockInteractions";

interface Props {
  interactions: Interaction[];
  riskCounts: Record<RiskLevel, number>;
  highestRisk: RiskLevel | null;
  drugCount: number;
}

export default function RiskSummaryBar({ interactions, riskCounts, highestRisk, drugCount }: Props) {
  const total = interactions.length;
  const meta = highestRisk ? RISK_META[highestRisk] : null;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* Top alert strip */}
      {meta && (
        <div
          className="px-5 py-3 flex items-center gap-3"
          style={{ background: meta.bg, borderBottom: `2px solid ${meta.border}` }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={meta.color} strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0 }}>
            {highestRisk === "X" || highestRisk === "D" ? (
              <>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </>
            ) : (
              <>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </>
            )}
          </svg>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: meta.color }}>{meta.label}</p>
            <p className="text-xs" style={{ color: meta.color + "CC" }}>{meta.description}</p>
          </div>
        </div>
      )}

      {/* Stats row */}
      <div
        className="px-5 py-4 flex flex-wrap items-center gap-4"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)" }}
      >
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Kontrol edilen</p>
          <p className="text-xl font-bold" style={{ color: "var(--navy)" }}>
            {drugCount} ilaç
          </p>
        </div>
        <div
          className="w-px h-8 self-center"
          style={{ background: "var(--border)" }}
        />
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Etkileşim bulundu</p>
          <p className="text-xl font-bold" style={{ color: total > 0 ? "#C0392B" : "#1E7A1E" }}>
            {total} sonuç
          </p>
        </div>
        <div className="flex-1" />
        {/* Risk chips */}
        <div className="flex flex-wrap gap-2">
          {(["X", "D", "C", "B"] as RiskLevel[]).map((level) => {
            if (riskCounts[level] === 0) return null;
            const m = RISK_META[level];
            return (
              <span
                key={level}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: m.bg, color: m.color, border: `1px solid ${m.border}` }}
              >
                <span
                  className="w-4 h-4 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: m.color + "25" }}
                >
                  {level}
                </span>
                {riskCounts[level]}× {level === "X" ? "Kontrendike" : level === "D" ? "Kaçın" : level === "C" ? "İzle" : "Minimal"}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
