import type { Drug } from "@/lib/mockDrugs";

export default function IngredientsTab({ drug }: { drug: Drug }) {
  const { activeIngredients, excipients } = drug;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Active ingredients */}
      <div
        className="rounded-2xl p-6"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex items-center gap-2 mb-5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(0,169,138,0.12)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--teal-dark)" }}>
              <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93l-1.41 1.41M5.34 17.66l-1.41 1.41M22 12h-2M4 12H2M19.07 19.07l-1.41-1.41M5.34 6.34l-1.41-1.41M12 22v-2M12 4V2" />
            </svg>
          </div>
          <h3 className="font-semibold text-base" style={{ color: "var(--navy)" }}>Etken Maddeler</h3>
          <span
            className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{ background: "rgba(0,169,138,0.12)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
          >
            {activeIngredients.length} bileşen
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {activeIngredients.map((ai, i) => (
            <div
              key={i}
              className="p-4 rounded-xl"
              style={{
                background: "linear-gradient(135deg, rgba(0,201,167,0.06) 0%, rgba(11,79,108,0.04) 100%)",
                border: "1px solid rgba(0,201,167,0.2)",
              }}
            >
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--navy)" }}>{ai.name}</p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{ai.amount}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Excipients */}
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
              <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
            </svg>
          </div>
          <h3 className="font-semibold text-base" style={{ color: "var(--navy)" }}>Yardımcı Maddeler</h3>
          <span
            className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{ background: "rgba(11,79,108,0.08)", color: "var(--navy)", border: "1px solid rgba(11,79,108,0.15)" }}
          >
            {excipients.length} madde
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {excipients.map((exc) => (
            <span
              key={exc}
              className="text-xs px-3 py-1.5 rounded-lg font-medium"
              style={{
                background: "var(--surface)",
                color: "var(--text-secondary)",
                border: "1px solid var(--border)",
              }}
            >
              {exc}
            </span>
          ))}
        </div>

        <div
          className="mt-5 p-3 rounded-xl flex gap-2"
          style={{ background: "rgba(11,79,108,0.04)", border: "1px solid rgba(11,79,108,0.08)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 1 }}>
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Alerjisi veya intoleransı olan hastalar için yardımcı madde içeriği değerlendirilmelidir.
            Sodyum ve laktoz içeriği için tam prospektüse başvurunuz.
          </p>
        </div>
      </div>
    </div>
  );
}
