"use client";

import { useState } from "react";
import { searchIngredients } from "@/lib/mockActiveIngredients";
import type { ActiveIngredient } from "@/lib/mockActiveIngredients";
import Link from "next/link";

const CLASS_COLORS: Record<string, string> = {
  "Aminopenisilin Antibiyotik": "#E3F5EF",
  "Beta-laktamaz İnhibitörü": "#E3F5EF",
  "Non-steroid Anti-inflamatuvar (NSAID)": "#FEF3E2",
  "Analjezik / Antipiretik": "#FEF3E2",
  "Biguanid Antidiyabetik": "#E6F1FB",
  "HMG-CoA Redüktaz İnhibitörü (Statin)": "#F0EAF8",
  "TNF-α İnhibitörü (Biyolojik)": "#FEE9E9",
  "K Vitamini Antagonisti (Oral Antikoagülan)": "#FEE9E9",
};

function IngredientCard({ ingredient }: { ingredient: ActiveIngredient }) {
  const [open, setOpen] = useState(false);
  const bg = CLASS_COLORS[ingredient.pharmacologicalClass] ?? "var(--surface)";

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all"
      style={{ background: "var(--surface-card)", border: "1.5px solid var(--border)", boxShadow: "var(--shadow-card)" }}
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-lg"
            style={{ background: bg, color: "var(--navy)" }}
          >
            {ingredient.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-base font-bold" style={{ color: "var(--navy)" }}>{ingredient.name}</h3>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md" style={{ background: "rgba(11,79,108,0.08)", color: "var(--navy)" }}>
                {ingredient.atcCode}
              </span>
            </div>
            <p className="text-xs italic mb-2" style={{ color: "var(--text-muted)" }}>{ingredient.latinName}</p>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block"
              style={{ background: bg, color: "var(--text-secondary)", border: `1px solid ${bg}` }}
            >
              {ingredient.pharmacologicalClass}
            </span>
          </div>
          <div className="flex-shrink-0 text-right hidden sm:block">
            <p className="text-2xl font-black" style={{ color: "var(--teal)" }}>{ingredient.drugCount}</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>ürün</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--text-secondary)" }}>
          {ingredient.mechanismOfAction}
        </p>

        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: "var(--teal)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Yarı ömür: <strong style={{ color: "var(--text-secondary)" }}>{ingredient.halfLife}</strong></span>
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-xs font-semibold ml-auto flex items-center gap-1 transition-colors"
            style={{ color: "var(--navy)" }}
          >
            {open ? "Daha az" : "Detaylar"}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expanded */}
      {open && (
        <div className="border-t px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5" style={{ borderColor: "var(--border)" }}>
          {/* Indications */}
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--navy)" }}>Endikasyonlar</p>
            <ul className="flex flex-col gap-1.5">
              {ingredient.indications.map((ind) => (
                <li key={ind} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: "var(--teal)" }} />
                  {ind}
                </li>
              ))}
            </ul>
          </div>

          {/* Side effects */}
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "#D35400" }}>Başlıca Yan Etkiler</p>
            <div className="flex flex-wrap gap-1.5">
              {ingredient.sideEffects.map((se) => (
                <span key={se} className="text-xs px-2 py-1 rounded-lg" style={{ background: "#FEF3E2", color: "#D35400" }}>{se}</span>
              ))}
            </div>
          </div>

          {/* Contraindications */}
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "#C0392B" }}>Kontrendikasyonlar</p>
            <ul className="flex flex-col gap-1.5">
              {ingredient.contraindications.map((ci) => (
                <li key={ci} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: "#E74C3C" }} />
                  {ci}
                </li>
              ))}
            </ul>
          </div>

          {/* Drugs */}
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--navy)" }}>Bu Etken Maddeyi İçeren Ürünler</p>
            <div className="flex flex-col gap-2">
              {ingredient.drugs.map((d) => (
                <Link
                  key={d.slug}
                  href={`/ilac/${d.slug}`}
                  className="flex items-center justify-between px-3 py-2 rounded-xl transition-all hover:opacity-80"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--navy)" }}>{d.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{d.form} · {d.strength}</p>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--text-muted)" }}>
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </Link>
              ))}
              {ingredient.drugCount > ingredient.drugs.length && (
                <p className="text-xs text-center py-1" style={{ color: "var(--text-muted)" }}>
                  +{ingredient.drugCount - ingredient.drugs.length} ürün daha
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ActiveIngredientSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(searchIngredients(""));

  const handleSearch = (q: string) => {
    setQuery(q);
    setResults(searchIngredients(q));
  };

  const pharmacologicalClasses = [...new Set(results.map((i) => i.pharmacologicalClass))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Search */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
      >
        <div
          className="flex items-center rounded-xl mb-4"
          style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
        >
          <div className="pl-4 pr-2" style={{ color: "var(--text-muted)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <input
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Etken madde adı, ATC kodu veya farmakolojik sınıf..."
            className="flex-1 py-3 pr-4 text-sm outline-none bg-transparent"
            style={{ color: "var(--text-primary)" }}
          />
          {query && (
            <button onClick={() => handleSearch("")} className="pr-3" style={{ color: "var(--text-muted)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          )}
        </div>

        {/* Popular classes */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>Sınıf:</span>
          {["Antibiyotik", "NSAID", "Statin", "Antidiyabetik", "Biyolojik"].map((t) => (
            <button
              key={t}
              onClick={() => handleSearch(t)}
              className="text-xs px-2.5 py-1 rounded-lg transition-all hover:opacity-80"
              style={{ background: "rgba(11,79,108,0.07)", color: "var(--navy)", border: "1px solid rgba(11,79,108,0.12)" }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-3 mb-5">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          <span className="font-bold" style={{ color: "var(--navy)" }}>{results.length}</span> etken madde
        </p>
        {results.length > 0 && (
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>· {pharmacologicalClasses.length} farmakolojik sınıf</span>
        )}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="rounded-2xl p-12 text-center" style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>"{query}" için sonuç bulunamadı.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {results.map((ing) => <IngredientCard key={ing.id} ingredient={ing} />)}
        </div>
      )}
    </div>
  );
}
