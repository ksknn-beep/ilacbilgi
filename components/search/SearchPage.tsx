"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SEARCH_RESULTS, DEFAULT_FILTERS, applyFilters } from "@/lib/mockSearchResults";
import type { Filters } from "@/lib/mockSearchResults";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import ResultsHeader from "./ResultsHeader";
import DrugCard from "./DrugCard";
import DrugListRow from "./DrugListRow";

export type ViewMode = "grid" | "list";
export type SortOption = "relevance" | "name" | "price-asc" | "price-desc";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [view, setView] = useState<ViewMode>("grid");
  const [sort, setSort] = useState<SortOption>("relevance");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  const filtered = applyFilters(
    SEARCH_RESULTS.filter(
      (d) =>
        query === "" ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.genericName.toLowerCase().includes(query.toLowerCase())
    ),
    filters,
    sort
  );

  useEffect(() => {
    let count = 0;
    if (filters.category !== "Tümü") count++;
    if (filters.form !== "Tümü") count++;
    if (filters.manufacturer !== "Tümü") count++;
    if (filters.country !== "Tümü") count++;
    if (filters.sgkOnly) count++;
    if (filters.activeOnly) count++;
    if (filters.prescriptionType !== "Tümü") count++;
    setActiveFiltersCount(count);
  }, [filters]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div>
      {/* Search header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)",
          paddingTop: "5rem",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 80% at 70% -10%, rgba(0,201,167,0.18) 0%, transparent 55%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-14">
          <nav className="flex items-center gap-2 text-xs mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>
            <a href="/" className="hover:text-white transition-colors">Ana Sayfa</a>
            <span>/</span>
            <span style={{ color: "rgba(255,255,255,0.8)" }}>İlaç Sorgula</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">İlaç Sorgula</h1>
          <SearchBar query={query} onChange={setQuery} />
        </div>
        <svg viewBox="0 0 1440 36" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
          <path d="M0,22 C480,44 960,0 1440,22 L1440,36 L0,36 Z" fill="var(--surface)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className={`flex-shrink-0 transition-all duration-300 ${filtersOpen ? "w-64" : "w-0 overflow-hidden"}`}>
            {filtersOpen && (
              <FilterPanel
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
                activeCount={activeFiltersCount}
              />
            )}
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <ResultsHeader
              count={filtered.length}
              query={query}
              view={view}
              sort={sort}
              filtersOpen={filtersOpen}
              activeFiltersCount={activeFiltersCount}
              onViewChange={setView}
              onSortChange={setSort}
              onToggleFilters={() => setFiltersOpen((v) => !v)}
            />

            {filtered.length === 0 ? (
              <div
                className="rounded-2xl flex flex-col items-center justify-center py-16 text-center mt-4"
                style={{ background: "var(--surface-card)", border: "1px solid var(--border)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(11,79,108,0.07)" }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--navy)" }}>
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                  Sonuç bulunamadı
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Arama kriterlerinizi değiştirmeyi veya filtreleri sıfırlamayı deneyin.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
                  style={{ background: "var(--navy)", color: "white" }}
                >
                  Filtreleri Sıfırla
                </button>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
                {filtered.map((drug) => (
                  <DrugCard key={drug.id} drug={drug} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-4">
                {filtered.map((drug) => (
                  <DrugListRow key={drug.id} drug={drug} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
