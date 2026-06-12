"use client";

import { useState } from "react";
import type { SGKDrug } from "@/lib/mockSGK";
import { STATUS_META } from "@/lib/mockSGK";

const rxColors: Record<string, { bg: string; text: string }> = {
  Normal: { bg: "#EAF5EA", text: "#1E7A1E" },
  Kırmızı: { bg: "#FEE9E9", text: "#C0392B" },
  Turuncu: { bg: "#FEF3E2", text: "#D35400" },
  Yeşil: { bg: "#E3F5EF", text: "#1A7A5E" },
  Mor: { bg: "#F0EAF8", text: "#6C3483" },
};

export default function SGKCard({ drug }: { drug: SGKDrug }) {
  const [open, setOpen] = useState(false);
  const meta = STATUS_META[drug.status];
  const rx = rxColors[drug.prescriptionTier];
  const patientPays = ((drug.price * drug.patientContribution) / 100).toFixed(2);
  const sgkPays = (drug.price - parseFloat(patientPays)).toFixed(2);

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "var(--surface-card)", border: `1.5px solid ${meta.border}`, boxShadow: "var(--shadow-card)" }}
    >
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-4">
        {/* Status badge */}
        <div
          className="w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ background: meta.bg, border: `1.5px solid ${meta.border}` }}
        >
          <span className="text-lg font-black" style={{ color: meta.color }}>{meta.icon}</span>
        </div>

        {/* Drug info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-sm font-bold" style={{ color: meta.color }}>{meta.label}</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: rx.bg, color: rx.text }}>
              {drug.prescriptionTier} Reçete
            </span>
            {drug.reportRequired && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "#E6F1FB", color: "#185FA5", border: "1px solid #B5D4F4" }}>
                Rapor Zorunlu
              </span>
            )}
          </div>
          <h3 className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{drug.name}</h3>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{drug.genericName} · {drug.atcCode} · SGK: {drug.sgkCode}</p>
        </div>

        {/* Price block */}
        <div className="flex-shrink-0 text-right hidden sm:block">
          <p className="text-xl font-black" style={{ color: "var(--navy)" }}>₺{drug.price.toFixed(2)}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Liste fiyatı</p>
        </div>

        {/* Expand */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors hover:bg-slate-100"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            style={{ color: "var(--text-muted)", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Payment breakdown strip */}
      <div
        className="px-5 py-3 flex flex-wrap items-center gap-4"
        style={{ background: meta.bg + "60", borderTop: `1px solid ${meta.border}`, borderBottom: open ? `1px solid ${meta.border}` : "none" }}
      >
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>SGK öder</p>
            <p className="text-base font-bold" style={{ color: meta.color }}>
              {drug.patientContribution === 0 ? "Tamamını" : `₺${sgkPays}`}
            </p>
          </div>
          {drug.patientContribution > 0 && (
            <>
              <div className="w-px h-8" style={{ background: meta.border }} />
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Hasta katkısı</p>
                <p className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                  %{drug.patientContribution} · ₺{patientPays}
                </p>
              </div>
            </>
          )}
          {drug.quota && (
            <>
              <div className="w-px h-8" style={{ background: meta.border }} />
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Aylık kota</p>
                <p className="text-base font-bold" style={{ color: "var(--text-primary)" }}>{drug.quota} kutu</p>
              </div>
            </>
          )}
          {drug.validUntil && (
            <>
              <div className="w-px h-8" style={{ background: meta.border }} />
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Rapor geçerlilik</p>
                <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{drug.validUntil}</p>
              </div>
            </>
          )}
        </div>

        {/* Progress bar for contribution */}
        {drug.patientContribution > 0 && (
          <div className="flex-1 min-w-24">
            <div className="h-2 rounded-full overflow-hidden" style={{ background: meta.border }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${100 - drug.patientContribution}%`, background: meta.color }}
              />
            </div>
            <div className="flex justify-between mt-0.5">
              <span className="text-xs" style={{ color: meta.color }}>SGK %{100 - drug.patientContribution}</span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Hasta %{drug.patientContribution}</span>
            </div>
          </div>
        )}
      </div>

      {/* Expanded details */}
      {open && (
        <div className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Conditions */}
          {drug.conditions && drug.conditions.length > 0 && (
            <div className="md:col-span-2">
              <p className="text-xs font-bold mb-3" style={{ color: "var(--navy)" }}>Geri Ödeme Koşulları</p>
              <div className="flex flex-col gap-2">
                {drug.conditions.map((c, i) => (
                  <div key={i} className="flex gap-2.5 p-3 rounded-xl" style={{ background: "#E6F1FB", border: "1px solid #B5D4F4" }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5" style={{ background: "#185FA5", color: "white" }}>{i + 1}</span>
                    <p className="text-xs leading-relaxed" style={{ color: "#0C447C" }}>{c}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Report info */}
          {drug.reportRequired && drug.reportType && (
            <div className="p-4 rounded-xl" style={{ background: "#FEF3E2", border: "1px solid #FAD7A0" }}>
              <p className="text-xs font-bold mb-1.5" style={{ color: "#D35400" }}>Gerekli Rapor</p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{drug.reportType}</p>
            </div>
          )}

          {/* Therapeutic equivalents */}
          {drug.therapeuticEquivalents && drug.therapeuticEquivalents.length > 0 && (
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "var(--navy)" }}>Terapötik Eşdeğerler</p>
              <div className="flex flex-wrap gap-2">
                {drug.therapeuticEquivalents.map((eq) => (
                  <span key={eq} className="text-xs px-3 py-1.5 rounded-lg font-medium" style={{ background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {drug.notes && drug.notes.length > 0 && (
            <div className="md:col-span-2">
              <p className="text-xs font-bold mb-2" style={{ color: "var(--navy)" }}>Notlar</p>
              {drug.notes.map((n, i) => (
                <div key={i} className="flex gap-2 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: "var(--teal)" }} />
                  {n}
                </div>
              ))}
            </div>
          )}

          {/* Drug details */}
          <div className="p-4 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="text-xs font-bold mb-3" style={{ color: "var(--navy)" }}>İlaç Bilgileri</p>
            {[
              ["Barkod", drug.barcode],
              ["Üretici", drug.manufacturer],
              ["Form", drug.form],
              ["Güç", drug.strength],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 text-xs" style={{ borderBottom: "1px solid var(--border)" }}>
                <span style={{ color: "var(--text-muted)" }}>{k}</span>
                <span className="font-medium" style={{ color: "var(--text-secondary)" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
