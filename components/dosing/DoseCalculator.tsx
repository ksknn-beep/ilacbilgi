"use client";

import { useState } from "react";
import { DOSING_DRUGS, calculateDose } from "@/lib/mockDosing";
import type { PatientType } from "@/lib/mockDosing";
import PatientForm from "./PatientForm";
import DrugSelector from "./DrugSelector";
import DoseResults from "./DoseResults";

export interface PatientData {
  type: PatientType;
  weight: string;
  weightUnit: "kg" | "lb";
  ageYears: string;
  ageMonths: string;
  renal: "normal" | "mild" | "moderate" | "severe";
  hepatic: "normal" | "mild" | "severe";
}

const DEFAULT_PATIENT: PatientData = {
  type: "adult",
  weight: "",
  weightUnit: "kg",
  ageYears: "",
  ageMonths: "0",
  renal: "normal",
  hepatic: "normal",
};

export default function DoseCalculator() {
  const [patient, setPatient] = useState<PatientData>(DEFAULT_PATIENT);
  const [selectedDrugId, setSelectedDrugId] = useState<string>("");
  const [calculated, setCalculated] = useState(false);

  const selectedDrug = DOSING_DRUGS.find((d) => d.id === selectedDrugId) ?? null;

  const weightKg =
    patient.weightUnit === "lb"
      ? parseFloat(patient.weight) / 2.205
      : parseFloat(patient.weight);

  const ageMonths =
    parseInt(patient.ageYears || "0") * 12 + parseInt(patient.ageMonths || "0");

  const results =
    calculated && selectedDrug && weightKg > 0
      ? calculateDose(selectedDrug, patient.type, weightKg, ageMonths)
      : [];

  const canCalculate =
    selectedDrugId !== "" &&
    patient.weight !== "" &&
    parseFloat(patient.weight) > 0 &&
    (patient.type === "adult" || patient.ageYears !== "");

  const handleCalculate = () => setCalculated(true);
  const handleReset = () => {
    setPatient(DEFAULT_PATIENT);
    setSelectedDrugId("");
    setCalculated(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* LEFT panel — inputs */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <DrugSelector
            drugs={DOSING_DRUGS}
            selectedId={selectedDrugId}
            onSelect={(id) => {
              setSelectedDrugId(id);
              setCalculated(false);
            }}
          />
          <PatientForm
            patient={patient}
            onChange={(p) => {
              setPatient(p);
              setCalculated(false);
            }}
          />

          {/* Calculate button */}
          <button
            onClick={handleCalculate}
            disabled={!canCalculate}
            className="w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: canCalculate
                ? "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)"
                : "var(--border)",
              color: canCalculate ? "white" : "var(--text-muted)",
              boxShadow: canCalculate ? "0 3px 16px rgba(11,79,108,0.35)" : "none",
            }}
          >
            Dozu Hesapla
          </button>

          {calculated && (
            <button
              onClick={handleReset}
              className="w-full py-2.5 rounded-xl text-xs font-medium transition-colors"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              Sıfırla
            </button>
          )}

          {/* Disclaimer */}
          <div
            className="p-4 rounded-xl flex gap-3"
            style={{ background: "rgba(211,84,0,0.06)", border: "1px solid rgba(211,84,0,0.15)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p className="text-xs leading-relaxed" style={{ color: "#784212" }}>
              Bu hesaplama klinik karar desteği amaçlıdır. Kesin doz için güncel prospektüs ve klinik
              kılavuzları esas alın.
            </p>
          </div>
        </div>

        {/* RIGHT panel — results */}
        <div className="lg:col-span-3">
          {!calculated ? (
            <div
              className="rounded-2xl flex flex-col items-center justify-center py-20 px-6 text-center h-full min-h-64"
              style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: "rgba(11,79,108,0.07)" }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--navy)" }}>
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M9 9h6M9 12h6M9 15h4" />
                </svg>
              </div>
              <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                Hesaplama sonuçları burada görünecek
              </h3>
              <p className="text-sm max-w-xs" style={{ color: "var(--text-muted)" }}>
                Soldaki formu doldurun ve &ldquo;Dozu Hesapla&rdquo; butonuna basın.
              </p>
            </div>
          ) : (
            <DoseResults
              drug={selectedDrug!}
              patient={patient}
              weightKg={weightKg}
              ageMonths={ageMonths}
              results={results}
            />
          )}
        </div>
      </div>
    </div>
  );
}
