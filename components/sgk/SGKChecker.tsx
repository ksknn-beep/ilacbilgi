"use client";

import { useState } from "react";
import { searchSGK, STATUS_META } from "@/lib/mockSGK";
import type { SGKDrug } from "@/lib/mockSGK";
import SGKCard from "./SGKCard";

export default function SGKChecker() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SGKDrug[]>([]);
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const handleSearch = () => {
    setResults(searchSGK(query));
    setSearched(true);
  };

  const filtered = filter === "all" ? results : results.filter((d) => d.status === filter);

  const counts = results.reduce<Record<string, number>>(
    (acc, d) => { acc[d.status] = (acc[d.status] || 0) + 1; return acc; },
    {}
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Search */}
      <div
        className="rounded-2xl p-6 mb-6"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div className="flex gap-3 mb-4">
          <div
            className="flex-1 flex items-center rounded-xl"
            style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
          >
            <div className="pl-4 pr-2" style={{ color: "var(--text-muted)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="İlaç adı, barkod, ATC veya SGK kodu..."
              className="flex-1 py-3 pr-4 text-sm outline-none bg-transparent"
              style={{ color: "var(--text-primary)" }}
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))", boxShadow: "0 2px 12px rgba(11,79,108,0.3)" }}
          >
            Sorgula
          </button>
          <button
            onClick={() => { setResults(searchSGK("")); setSearched(true); setQuery(""); }}
            className="px-4 py-3 rounded-xl text-sm font-medium transition-colors"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
          >
            Tümünü Listele
          </button>
        </div>

        {/* Quick search chips */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>Örnek:</span>
          {["Augmentin", "Adalimumab", "Metformin", "Varfarin", "Tiotropiyum"].map((s) => (
            <button
              key={s}
              onClick={() => { setQuery(s); setResults(searchSGK(s)); setSearched(true); }}
              className="text-xs px-2.5 py-1 rounded-lg transition-all hover:opacity-80"
              style={{ background: "rgba(11,79,108,0.07)", color: "var(--navy)", border: "1px solid rgba(11,79,108,0.12)" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {!searched ? (
        <div
          className="rounded-2xl flex flex-col items-center justify-center py-16 text-center"
          style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(11,79,108,0.07)" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--navy)" }}>
              <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
              <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
            </svg>
          </div>
          <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>SGK geri ödeme durumunu sorgulayın</h3>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>İlaç adı, barkod veya SGK kodu ile arama yapın.</p>
        </div>
      ) : (
        <>
          {/* Results summary */}
          {results.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                <span className="font-bold" style={{ color: "var(--navy)" }}>{results.length}</span> sonuç bulundu
              </p>
              <div className="flex flex-wrap gap-2 ml-2">
                {[
                  { key: "all", label: "Tümü", count: results.length },
                  { key: "fully", label: "Tam Ödeme" },
                  { key: "conditional", label: "Koşullu" },
                  { key: "partial", label: "Kısmi" },
                ].map((f) => {
                  const cnt = f.key === "all" ? results.length : (counts[f.key] || 0);
                  if (cnt === 0) return null;
                  return (
                    <button
                      key={f.key}
                      onClick={() => setFilter(f.key)}
                      className="text-xs font-semibold px-3 py-1 rounded-full transition-all"
                      style={
                        filter === f.key
                          ? { background: "var(--navy)", color: "white" }
                          : { background: "var(--surface-card)", color: "var(--text-secondary)", border: "1px solid var(--border)" }
                      }
                    >
                      {f.label} ({cnt})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-2xl p-8 text-center" style={{ background: "var(--surface-card)", border: "1px solid var(--border)" }}>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>Sonuç bulunamadı.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((drug) => <SGKCard key={drug.id} drug={drug} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
