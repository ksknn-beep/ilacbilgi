import type { DosingDrug } from "@/lib/mockDosing";
import type { PatientData } from "./DoseCalculator";

interface CalcResult {
  dose: {
    min: number; max: number; unit: string; perKg: boolean;
    frequency: string; route: "oral" | "iv" | "im" | "topical"; notes?: string;
  };
  calculated: { min: number; max: number; unit: string; label: string };
}

const routeLabels: Record<string, { label: string; color: string; bg: string }> = {
  oral: { label: "Oral", color: "#0B4F6C", bg: "rgba(11,79,108,0.08)" },
  iv: { label: "IV", color: "#7B0D1E", bg: "#FEE9E9" },
  im: { label: "IM", color: "#D35400", bg: "#FEF3E2" },
  topical: { label: "Topikal", color: "#1A7A5E", bg: "#E3F5EF" },
};

interface Props {
  drug: DosingDrug;
  patient: PatientData;
  weightKg: number;
  ageMonths: number;
  results: CalcResult[];
}

export default function DoseResults({ drug, patient, weightKg, ageMonths, results }: Props) {
  const patientSource = patient.type === "pediatric" ? drug.pediatric : drug.adult;
  const maxDose = patientSource.maxDailyDose;
  const renalWarning = patient.renal !== "normal" && drug.renalAdjustment;
  const hepaticWarning = patient.hepatic !== "normal" && drug.hepaticAdjustment;

  const pregnancyColors: Record<string, { bg: string; text: string }> = {
    A: { bg: "#EAF5EA", text: "#1E7A1E" },
    B: { bg: "#E3F5EF", text: "#1A7A5E" },
    C: { bg: "#FEF3E2", text: "#D35400" },
    D: { bg: "#FEE9E9", text: "#C0392B" },
    X: { bg: "#FEE9E9", text: "#7B0D1E" },
  };
  const pregKey = drug.pregnancyCategory.charAt(0) as keyof typeof pregnancyColors;
  const pregColor = pregnancyColors[pregKey] ?? { bg: "var(--surface)", text: "var(--text-secondary)" };

  return (
    <div className="flex flex-col gap-5">
      {/* Patient summary card */}
      <div
        className="rounded-2xl p-5"
        style={{
          background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 100%)",
          boxShadow: "0 4px 20px rgba(11,79,108,0.2)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
              {patient.type === "adult" ? (
                <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>
              ) : (
                <><circle cx="12" cy="8" r="4" /><path d="M8 21v-1a4 4 0 014-4h0a4 4 0 014 4v1" /></>
              )}
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em" }}>
              HESAPLAMA PROFİLİ
            </p>
            <p className="text-sm font-semibold text-white">
              {drug.name} — {patient.type === "adult" ? "Yetişkin" : "Pediatrik"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "Ağırlık",
              value: `${parseFloat(patient.weight).toFixed(1)} kg`,
              icon: "M3 6h18M3 12h18M3 18h18",
            },
            ...(patient.type === "pediatric"
              ? [{
                  label: "Yaş",
                  value: ageMonths >= 12
                    ? `${Math.floor(ageMonths / 12)}y ${ageMonths % 12}a`
                    : `${ageMonths} ay`,
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                }]
              : []),
            {
              label: "Böbrek",
              value: patient.renal === "normal" ? "Normal" : patient.renal === "mild" ? "Hafif↓" : patient.renal === "moderate" ? "Orta↓" : "Ağır↓",
              icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="px-3 py-2.5 rounded-xl text-center"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{item.label}</p>
              <p className="text-sm font-bold text-white mt-0.5">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warnings */}
      {(renalWarning || hepaticWarning) && (
        <div className="flex flex-col gap-2">
          {renalWarning && (
            <div
              className="p-3.5 rounded-xl flex gap-2.5"
              style={{ background: "#FEF3E2", border: "1px solid #FAD7A0" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <div>
                <p className="text-xs font-bold mb-0.5" style={{ color: "#D35400" }}>Böbrek Yetmezliği — Doz Ayarlaması</p>
                <p className="text-xs leading-relaxed" style={{ color: "#784212" }}>{drug.renalAdjustment}</p>
              </div>
            </div>
          )}
          {hepaticWarning && (
            <div
              className="p-3.5 rounded-xl flex gap-2.5"
              style={{ background: "#FEF3E2", border: "1px solid #FAD7A0" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <div>
                <p className="text-xs font-bold mb-0.5" style={{ color: "#D35400" }}>Karaciğer Yetmezliği — Doz Ayarlaması</p>
                <p className="text-xs leading-relaxed" style={{ color: "#784212" }}>{drug.hepaticAdjustment}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dose result cards */}
      {results.map((r, i) => {
        const rm = routeLabels[r.dose.route] ?? routeLabels.oral;
        return (
          <div
            key={i}
            className="rounded-2xl overflow-hidden"
            style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
          >
            {/* Result header */}
            <div
              className="px-5 py-4"
              style={{
                background: "linear-gradient(135deg, rgba(0,201,167,0.08) 0%, rgba(11,79,108,0.05) 100%)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-lg"
                  style={{ background: rm.bg, color: rm.color }}
                >
                  {rm.label}
                </span>
                {r.dose.notes && (
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{r.dose.notes}</span>
                )}
                {results.length > 1 && (
                  <span
                    className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ background: "rgba(11,79,108,0.08)", color: "var(--navy)" }}
                  >
                    Seçenek {i + 1}
                  </span>
                )}
              </div>

              {/* BIG dose display */}
              <div className="flex items-baseline gap-2 flex-wrap">
                <span
                  className="text-3xl font-black tabular-nums"
                  style={{ color: "var(--navy)" }}
                >
                  {r.dose.perKg
                    ? `${(r.dose.min * parseFloat(String(weightKg))).toFixed(0)}${r.calculated.min !== (r.dose.min * parseFloat(String(weightKg))) ? `–${r.calculated.max.toFixed(0)}` : ""}`
                    : `${r.calculated.min}${r.calculated.min !== r.calculated.max ? `–${r.calculated.max}` : ""}`}
                </span>
                <span className="text-lg font-semibold" style={{ color: "var(--navy-light)" }}>mg/gün</span>
                <span
                  className="text-sm px-3 py-1 rounded-full font-semibold"
                  style={{ background: "rgba(0,201,167,0.12)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
                >
                  {r.dose.frequency}
                </span>
              </div>
            </div>

            {/* Breakdown */}
            <div className="px-5 py-4">
              {r.dose.perKg && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: "Doz/kg/gün", value: `${r.dose.min}–${r.dose.max} mg` },
                    { label: "Ağırlık", value: `${parseFloat(String(weightKg)).toFixed(1)} kg` },
                    {
                      label: "Günlük Toplam",
                      value: `${(r.dose.min * parseFloat(String(weightKg))).toFixed(0)}–${(r.dose.max * parseFloat(String(weightKg))).toFixed(0)} mg`,
                    },
                    ...(maxDose
                      ? [{
                          label: "Maks. Doz",
                          value: maxDose.value > 100
                            ? `${maxDose.value} mg`
                            : `${maxDose.value} ${maxDose.unit}`,
                        }]
                      : []),
                  ].map((cell) => (
                    <div
                      key={cell.label}
                      className="p-3 rounded-xl text-center"
                      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                    >
                      <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{cell.label}</p>
                      <p className="text-sm font-bold" style={{ color: "var(--navy)" }}>{cell.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Available forms */}
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Mevcut Formlar</p>
                <div className="flex flex-wrap gap-2">
                  {drug.availableForms.map((form) => (
                    <span
                      key={form}
                      className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
                    >
                      {form}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Special notes + pregnancy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {patientSource.specialNotes.length > 0 && (
          <div
            className="rounded-2xl p-5"
            style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
          >
            <p className="text-xs font-bold mb-3" style={{ color: "var(--navy)" }}>Özel Notlar</p>
            <ul className="flex flex-col gap-2">
              {patientSource.specialNotes.map((note, i) => (
                <li key={i} className="flex gap-2 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: "var(--teal)" }} />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          className="rounded-2xl p-5"
          style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
        >
          <p className="text-xs font-bold mb-3" style={{ color: "var(--navy)" }}>Gebelik & Diğer</p>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>Gebelik Kategorisi</span>
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-lg"
                style={{ background: pregColor.bg, color: pregColor.text }}
              >
                Kategori {drug.pregnancyCategory}
              </span>
            </div>
            {maxDose && (
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>Maks. Günlük Doz</span>
                <span className="text-xs font-bold" style={{ color: "var(--navy)" }}>
                  {maxDose.value} {maxDose.unit}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
