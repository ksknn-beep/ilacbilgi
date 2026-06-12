"use client";

import { CATEGORIES, FORMS, MANUFACTURERS, COUNTRIES } from "@/lib/mockSearchResults";
import type { Filters } from "@/lib/mockSearchResults";

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
  activeCount: number;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
      <p className="text-xs font-bold mb-2.5" style={{ color: "var(--text-primary)" }}>{title}</p>
      {children}
    </div>
  );
}

function SelectFilter({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
          style={
            value === opt
              ? { background: "var(--navy)", color: "white" }
              : { background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-1">
      <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{label}</span>
      <div
        className="relative w-9 h-5 rounded-full transition-all duration-200 flex-shrink-0"
        style={{ background: checked ? "var(--teal)" : "var(--border)" }}
        onClick={() => onChange(!checked)}
      >
        <div
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200"
          style={{ left: checked ? "calc(100% - 18px)" : "2px" }}
        />
      </div>
    </label>
  );
}

export default function FilterPanel({ filters, onChange, onReset, activeCount }: Props) {
  const set = (key: keyof Filters, value: string | boolean) =>
    onChange({ ...filters, [key]: value });

  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-4 sticky top-20"
      style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--navy)" }}>
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <span className="text-sm font-bold" style={{ color: "var(--navy)" }}>Filtreler</span>
          {activeCount > 0 && (
            <span
              className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center"
              style={{ background: "var(--teal)", color: "white" }}
            >
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="text-xs font-semibold transition-colors"
            style={{ color: "var(--teal-dark)" }}
          >
            Sıfırla
          </button>
        )}
      </div>

      {/* SGK & Durum toggles */}
      <Section title="Hızlı Filtreler">
        <div className="flex flex-col gap-1">
          <Toggle label="Yalnızca SGK İlaçları" checked={filters.sgkOnly} onChange={(v) => set("sgkOnly", v)} />
          <Toggle label="Yalnızca Aktif İlaçlar" checked={filters.activeOnly} onChange={(v) => set("activeOnly", v)} />
        </div>
      </Section>

      {/* Category */}
      <Section title="Kategori">
        <SelectFilter
          value={filters.category}
          options={CATEGORIES}
          onChange={(v) => set("category", v)}
        />
      </Section>

      {/* Form */}
      <Section title="İlaç Formu">
        <SelectFilter
          value={filters.form}
          options={FORMS}
          onChange={(v) => set("form", v)}
        />
      </Section>

      {/* Prescription type */}
      <Section title="Reçete Türü">
        <SelectFilter
          value={filters.prescriptionType}
          options={["Tümü", "Normal", "Kırmızı", "Turuncu"]}
          onChange={(v) => set("prescriptionType", v)}
        />
      </Section>

      {/* Manufacturer */}
      <Section title="Üretici Firma">
        <div className="flex flex-col gap-1">
          {MANUFACTURERS.slice(0, 6).map((m) => (
            <label key={m} className="flex items-center gap-2 cursor-pointer py-0.5">
              <div
                className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all"
                style={
                  filters.manufacturer === m
                    ? { background: "var(--navy)", border: "1.5px solid var(--navy)" }
                    : { background: "var(--surface)", border: "1.5px solid var(--border)" }
                }
                onClick={() => set("manufacturer", m)}
              >
                {filters.manufacturer === m && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>
              <span
                className="text-xs"
                style={{ color: filters.manufacturer === m ? "var(--navy)" : "var(--text-secondary)", fontWeight: filters.manufacturer === m ? 600 : 400 }}
              >
                {m}
              </span>
            </label>
          ))}
        </div>
      </Section>

      {/* Country */}
      <div>
        <p className="text-xs font-bold mb-2.5" style={{ color: "var(--text-primary)" }}>Üretim Ülkesi</p>
        <SelectFilter
          value={filters.country}
          options={COUNTRIES}
          onChange={(v) => set("country", v)}
        />
      </div>
    </div>
  );
}
