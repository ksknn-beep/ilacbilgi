"use client";

import type { PatientData } from "./DoseCalculator";

interface Props {
  patient: PatientData;
  onChange: (p: PatientData) => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "9px 12px",
  fontSize: "13px",
  borderRadius: "10px",
  background: "var(--surface)",
  border: "1.5px solid var(--border)",
  color: "var(--text-primary)",
  outline: "none",
  fontFamily: "inherit",
};

export default function PatientForm({ patient, onChange }: Props) {
  const set = (key: keyof PatientData, value: string) =>
    onChange({ ...patient, [key]: value });

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
    >
      <p className="text-xs font-bold mb-4" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>
        HASTA BİLGİLERİ
      </p>

      {/* Patient type toggle */}
      <Field label="Hasta Türü">
        <div
          className="flex p-1 rounded-xl"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {(["adult", "pediatric"] as const).map((t) => (
            <button
              key={t}
              onClick={() => set("type", t)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1.5"
              style={
                patient.type === t
                  ? { background: "var(--navy)", color: "white", boxShadow: "0 2px 8px rgba(11,79,108,0.25)" }
                  : { color: "var(--text-secondary)" }
              }
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {t === "adult" ? (
                  <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>
                ) : (
                  <><circle cx="12" cy="8" r="4" /><path d="M8 21v-1a4 4 0 014-4h0a4 4 0 014 4v1" /></>
                )}
              </svg>
              {t === "adult" ? "Yetişkin" : "Pediatrik"}
            </button>
          ))}
        </div>
      </Field>

      <div className="mt-4 flex flex-col gap-3">
        {/* Weight */}
        <Field label="Vücut Ağırlığı">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type="number"
                value={patient.weight}
                onChange={(e) => set("weight", e.target.value)}
                placeholder={patient.type === "pediatric" ? "Örn: 20" : "Örn: 70"}
                style={{ ...inputStyle, paddingRight: "40px" }}
              />
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold"
                style={{ color: "var(--text-muted)" }}
              >
                {patient.weightUnit}
              </span>
            </div>
            <button
              onClick={() =>
                set("weightUnit", patient.weightUnit === "kg" ? "lb" : "kg")
              }
              className="px-3 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: "var(--surface)",
                border: "1.5px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {patient.weightUnit === "kg" ? "→ lb" : "→ kg"}
            </button>
          </div>
          {patient.weightUnit === "lb" && patient.weight && (
            <p className="text-xs mt-1" style={{ color: "var(--teal-dark)" }}>
              ≈ {(parseFloat(patient.weight) / 2.205).toFixed(1)} kg
            </p>
          )}
        </Field>

        {/* Age — pediatric only */}
        {patient.type === "pediatric" && (
          <Field label="Yaş">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="number"
                  value={patient.ageYears}
                  onChange={(e) => set("ageYears", e.target.value)}
                  placeholder="Yıl"
                  min="0"
                  style={{ ...inputStyle, paddingRight: "34px" }}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "var(--text-muted)" }}>yıl</span>
              </div>
              <div className="flex-1 relative">
                <input
                  type="number"
                  value={patient.ageMonths}
                  onChange={(e) => set("ageMonths", e.target.value)}
                  placeholder="Ay"
                  min="0"
                  max="11"
                  style={{ ...inputStyle, paddingRight: "30px" }}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "var(--text-muted)" }}>ay</span>
              </div>
            </div>
          </Field>
        )}

        {/* Renal function */}
        <Field label="Böbrek Fonksiyonu">
          <select
            value={patient.renal}
            onChange={(e) => set("renal", e.target.value)}
            style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
          >
            <option value="normal">Normal (GFR ≥60)</option>
            <option value="mild">Hafif bozukluk (GFR 45–60)</option>
            <option value="moderate">Orta bozukluk (GFR 30–45)</option>
            <option value="severe">Ağır bozukluk (GFR &lt;30)</option>
          </select>
        </Field>

        {/* Hepatic function */}
        <Field label="Karaciğer Fonksiyonu">
          <select
            value={patient.hepatic}
            onChange={(e) => set("hepatic", e.target.value)}
            style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
          >
            <option value="normal">Normal</option>
            <option value="mild">Hafif yetmezlik (Child-Pugh A)</option>
            <option value="severe">Ciddi yetmezlik (Child-Pugh B/C)</option>
          </select>
        </Field>
      </div>
    </div>
  );
}
