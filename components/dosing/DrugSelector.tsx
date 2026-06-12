"use client";

import { useState } from "react";
import type { DosingDrug } from "@/lib/mockDosing";

const CATEGORIES = ["Tümü", "Antibiyotik", "NSAİİ / Analjezik", "Analjezik / Antipiretik", "Antidiyabetik", "Kalsiyum Kanal Blokörü", "Antibiyotik (Fluorokinolon)"];

interface Props {
  drugs: DosingDrug[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function DrugSelector({ drugs, selectedId, onSelect }: Props) {
  const [cat, setCat] = useState("Tümü");
  const [query, setQuery] = useState("");

  const filtered = drugs.filter((d) => {
    const matchCat = cat === "Tümü" || d.category === cat;
    const matchQ = query === "" || d.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
    >
      <p className="text-xs font-bold mb-3" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>
        İLAÇ SEÇİN
      </p>

      {/* Search */}
      <div
        className="flex items-center rounded-xl mb-3"
        style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
      >
        <div className="pl-3 pr-2" style={{ color: "var(--text-muted)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="İlaç ara..."
          className="flex-1 py-2 pr-3 text-xs outline-none bg-transparent"
          style={{ color: "var(--text-primary)" }}
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {["Tümü", "Antibiyotik", "Analjezik"].map((c) => {
          const isActive = cat === c || (c === "Antibiyotik" && cat.startsWith("Antibiyotik"));
          return (
            <button
              key={c}
              onClick={() => setCat(c === "Tümü" ? "Tümü" : c === "Antibiyotik" ? "Antibiyotik" : "Analjezik / Antipiretik")}
              className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
              style={isActive
                ? { background: "var(--navy)", color: "white" }
                : { background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }
              }
            >
              {c}
            </button>
          );
        })}
        <button
          onClick={() => setCat("Tümü")}
          className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
          style={cat === "Tümü"
            ? { background: "var(--navy)", color: "white" }
            : { background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }
          }
        >
          Diğer
        </button>
      </div>

      {/* Drug list */}
      <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto pr-1">
        {filtered.map((drug) => {
          const isSelected = drug.id === selectedId;
          return (
            <button
              key={drug.id}
              onClick={() => onSelect(drug.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150"
              style={
                isSelected
                  ? {
                      background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                      border: "1px solid transparent",
                    }
                  : {
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                    }
              }
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: isSelected ? "rgba(255,255,255,0.15)" : "rgba(11,79,108,0.08)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: isSelected ? "white" : "var(--navy)" }}>
                  <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: isSelected ? "white" : "var(--text-primary)" }}>
                  {drug.name}
                </p>
                <p className="text-xs truncate" style={{ color: isSelected ? "rgba(255,255,255,0.65)" : "var(--text-muted)" }}>
                  {drug.category}
                </p>
              </div>
              {isSelected && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
