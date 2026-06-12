"use client";

import { useState, useRef, useEffect } from "react";
import { DRUG_LIST, checkInteractions, RISK_META } from "@/lib/mockInteractions";
import type { Interaction, RiskLevel } from "@/lib/mockInteractions";
import InteractionCard from "./InteractionCard";
import RiskSummaryBar from "./RiskSummaryBar";

export default function InteractionChecker() {
  const [selectedDrugs, setSelectedDrugs] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [checked, setChecked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.length >= 1
    ? DRUG_LIST.filter(
        (d) =>
          d.toLowerCase().includes(query.toLowerCase()) &&
          !selectedDrugs.includes(d)
      ).slice(0, 8)
    : DRUG_LIST.filter((d) => !selectedDrugs.includes(d)).slice(0, 8);

  const addDrug = (drug: string) => {
    if (selectedDrugs.includes(drug) || selectedDrugs.length >= 8) return;
    setSelectedDrugs((prev) => [...prev, drug]);
    setQuery("");
    setChecked(false);
    inputRef.current?.focus();
  };

  const removeDrug = (drug: string) => {
    setSelectedDrugs((prev) => prev.filter((d) => d !== drug));
    setChecked(false);
  };

  const handleCheck = () => {
    setInteractions(checkInteractions(selectedDrugs));
    setChecked(true);
  };

  const reset = () => {
    setSelectedDrugs([]);
    setInteractions([]);
    setChecked(false);
    setQuery("");
  };

  const riskCounts = interactions.reduce<Record<RiskLevel, number>>(
    (acc, ix) => { acc[ix.level] = (acc[ix.level] || 0) + 1; return acc; },
    { X: 0, D: 0, C: 0, B: 0, A: 0 }
  );

  const highestRisk: RiskLevel | null = (["X", "D", "C", "B", "A"] as RiskLevel[]).find(
    (l) => riskCounts[l] > 0
  ) ?? null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT — drug selector */}
        <div className="flex flex-col gap-4">
          {/* Search input */}
          <div
            className="rounded-2xl p-5"
            style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
          >
            <p className="text-xs font-bold mb-3" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>
              İLAÇ EKLE (maks. 8)
            </p>
            <div className="relative">
              <div
                className="flex items-center rounded-xl transition-all duration-150"
                style={{
                  border: `1.5px solid ${focused ? "var(--teal)" : "var(--border)"}`,
                  background: "var(--surface)",
                  boxShadow: focused ? "0 0 0 3px rgba(0,201,167,0.12)" : "none",
                }}
              >
                <div className="pl-3 pr-2" style={{ color: "var(--text-muted)" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 150)}
                  placeholder="İlaç adı yaz..."
                  className="flex-1 py-2.5 pr-3 text-sm outline-none bg-transparent"
                  style={{ color: "var(--text-primary)" }}
                  disabled={selectedDrugs.length >= 8}
                  autoComplete="off"
                />
              </div>

              {focused && filtered.length > 0 && (
                <div
                  className="absolute top-full left-0 right-0 mt-1.5 rounded-xl overflow-hidden z-30"
                  style={{ background: "white", boxShadow: "var(--shadow-hover)", border: "1px solid var(--border)" }}
                >
                  {filtered.map((drug) => (
                    <button
                      key={drug}
                      type="button"
                      onMouseDown={() => addDrug(drug)}
                      className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 hover:bg-slate-50 transition-colors"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--teal)", flexShrink: 0 }}>
                        <circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" />
                      </svg>
                      {drug}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected drugs */}
            <div className="mt-4 flex flex-col gap-2">
              {selectedDrugs.length === 0 ? (
                <div
                  className="text-center py-6 rounded-xl"
                  style={{ background: "var(--surface)", border: "2px dashed var(--border)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-2" style={{ color: "var(--text-muted)" }}>
                    <path d="M12 2a5 5 0 11-5 5 5 5 0 015-5M12 17a9 9 0 00-9 9h18a9 9 0 00-9-9z" />
                  </svg>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>En az 2 ilaç ekleyin</p>
                </div>
              ) : (
                selectedDrugs.map((drug, i) => (
                  <div
                    key={drug}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: "var(--navy)", color: "white" }}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 text-xs font-medium truncate" style={{ color: "var(--text-primary)" }}>
                      {drug}
                    </span>
                    <button
                      onClick={() => removeDrug(drug)}
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-4 flex flex-col gap-2">
              <button
                onClick={handleCheck}
                disabled={selectedDrugs.length < 2}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                  color: "white",
                  boxShadow: selectedDrugs.length >= 2 ? "0 2px 12px rgba(11,79,108,0.3)" : "none",
                }}
              >
                {selectedDrugs.length < 2
                  ? `${selectedDrugs.length}/2 ilaç eklendi`
                  : `${selectedDrugs.length} İlaç için Kontrol Et`}
              </button>
              {selectedDrugs.length > 0 && (
                <button
                  onClick={reset}
                  className="w-full py-2 rounded-xl text-xs font-medium transition-colors"
                  style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
                >
                  Temizle
                </button>
              )}
            </div>
          </div>

          {/* Pair count info */}
          {selectedDrugs.length >= 2 && (
            <div
              className="rounded-xl px-4 py-3 flex items-center gap-3"
              style={{ background: "rgba(0,201,167,0.07)", border: "1px solid rgba(0,201,167,0.2)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--teal-dark)", flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
              </svg>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                <span className="font-semibold" style={{ color: "var(--teal-dark)" }}>
                  {(selectedDrugs.length * (selectedDrugs.length - 1)) / 2} çift
                </span>{" "}
                kontrol edilecek
              </p>
            </div>
          )}
        </div>

        {/* RIGHT — results */}
        <div className="lg:col-span-2">
          {!checked ? (
            <div
              className="rounded-2xl flex flex-col items-center justify-center py-16 px-6 text-center"
              style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: "rgba(0,201,167,0.1)" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--teal)" }}>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9.5 12l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                Etkileşim sonuçları burada görünecek
              </h3>
              <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>
                Soldan en az 2 ilaç seçin ve &ldquo;Kontrol Et&rdquo; butonuna basın.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <RiskSummaryBar
                interactions={interactions}
                riskCounts={riskCounts}
                highestRisk={highestRisk}
                drugCount={selectedDrugs.length}
              />
              {interactions.length === 0 ? (
                <div
                  className="rounded-2xl p-8 flex flex-col items-center text-center"
                  style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                    style={{ background: "#EAF5EA" }}
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E7A1E" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: "#1E7A1E" }}>
                    Kayıtlı etkileşim bulunamadı
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    Seçili ilaçlar arasında bilinen klinik etkileşim tespit edilmedi. Her kombinasyon için klinik değerlendirme yapınız.
                  </p>
                </div>
              ) : (
                interactions.map((ix) => (
                  <InteractionCard key={ix.id} interaction={ix} />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
