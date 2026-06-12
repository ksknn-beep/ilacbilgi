import type { Drug } from "@/lib/mockDrugs";

export default function IndicationsTab({ drug }: { drug: Drug }) {
  const indications = drug.prospectus.indications;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2">
        <div
          className="rounded-2xl p-6"
          style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(0,169,138,0.12)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--teal-dark)" }}>
                <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
              </svg>
            </div>
            <h3 className="font-semibold text-base" style={{ color: "var(--navy)" }}>
              Onaylı Endikasyonlar
            </h3>
            <span
              className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full"
              style={{ background: "rgba(0,169,138,0.12)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
            >
              {indications.length} endikasyon
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {indications.map((ind, i) => {
              const [title, ...rest] = ind.split(":");
              const desc = rest.join(":").trim();
              return (
                <div
                  key={i}
                  className="flex gap-3 p-4 rounded-xl"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: "var(--teal)", color: "white" }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    {desc ? (
                      <>
                        <p className="text-sm font-semibold mb-0.5" style={{ color: "var(--text-primary)" }}>{title}</p>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{desc}</p>
                      </>
                    ) : (
                      <p className="text-sm" style={{ color: "var(--text-primary)" }}>{title}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Side note */}
      <div className="flex flex-col gap-4">
        <div
          className="rounded-2xl p-5"
          style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
        >
          <h4 className="font-semibold text-sm mb-3" style={{ color: "var(--navy)" }}>Terapötik Sınıf</h4>
          <div
            className="text-sm px-3 py-2 rounded-lg font-medium"
            style={{ background: "rgba(11,79,108,0.07)", color: "var(--navy)" }}
          >
            {drug.therapeuticClass}
          </div>
          <div className="mt-3 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            ATC Kodu: <span className="font-semibold" style={{ color: "var(--text-secondary)" }}>{drug.atcCode}</span>
            <br />
            {drug.atcName}
          </div>
        </div>

        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(0,201,167,0.06)",
            border: "1px solid rgba(0,201,167,0.2)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--teal-dark)" }}>
              <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
            </svg>
            <span className="text-xs font-bold" style={{ color: "var(--teal-dark)" }}>Önemli Not</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Bu endikasyonlar TİTCK onaylı kullanımları kapsar. Ofis dışı (off-label) kullanım için güncel
            klinik rehberlere ve uzman görüşüne başvurunuz.
          </p>
        </div>
      </div>
    </div>
  );
}
