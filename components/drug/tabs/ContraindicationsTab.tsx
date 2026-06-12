import type { Drug } from "@/lib/mockDrugs";

export default function ContraindicationsTab({ drug }: { drug: Drug }) {
  const { contraindications, warnings } = drug.prospectus;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Contraindications */}
      <div
        className="rounded-2xl p-6"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex items-center gap-2 mb-5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#FEE9E9" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <h3 className="font-semibold text-base" style={{ color: "#C0392B" }}>Kontrendikasyonlar</h3>
          <span
            className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{ background: "#FEE9E9", color: "#C0392B", border: "1px solid #F5B7B1" }}
          >
            {contraindications.length} madde
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {contraindications.map((c, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 rounded-xl"
              style={{ background: "#FFF8F8", border: "1px solid #F5B7B1" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 2 }}>
                <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              <p className="text-sm leading-relaxed" style={{ color: "#7B241C" }}>{c}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warnings */}
      <div
        className="rounded-2xl p-6"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex items-center gap-2 mb-5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#FEF3E2" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2.5" strokeLinecap="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h3 className="font-semibold text-base" style={{ color: "#D35400" }}>Uyarılar & Önlemler</h3>
          <span
            className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full"
            style={{ background: "#FEF3E2", color: "#D35400", border: "1px solid #FAD7A0" }}
          >
            {warnings.length} uyarı
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {warnings.map((w, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 rounded-xl"
              style={{ background: "#FFFBF5", border: "1px solid #FAD7A0" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 2 }}>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <p className="text-sm leading-relaxed" style={{ color: "#784212" }}>{w}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
