import type { ViewMode, SortOption } from "./SearchPage";

interface Props {
  count: number;
  query: string;
  view: ViewMode;
  sort: SortOption;
  filtersOpen: boolean;
  activeFiltersCount: number;
  onViewChange: (v: ViewMode) => void;
  onSortChange: (s: SortOption) => void;
  onToggleFilters: () => void;
}

export default function ResultsHeader({
  count, query, view, sort, filtersOpen, activeFiltersCount,
  onViewChange, onSortChange, onToggleFilters,
}: Props) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Toggle filters button */}
      <button
        onClick={onToggleFilters}
        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
        style={
          filtersOpen
            ? { background: "var(--navy)", color: "white" }
            : { background: "var(--surface-card)", color: "var(--text-secondary)", border: "1px solid var(--border)" }
        }
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filtreler
        {activeFiltersCount > 0 && (
          <span
            className="w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center"
            style={{ background: "var(--teal)", color: "white" }}
          >
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* Result count */}
      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
        {query ? (
          <>
            <span className="font-semibold" style={{ color: "var(--text-primary)" }}>&ldquo;{query}&rdquo;</span>
            {" "}için{" "}
          </>
        ) : null}
        <span className="font-bold" style={{ color: "var(--navy)" }}>{count}</span> sonuç
      </p>

      <div className="flex-1" />

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>Sırala:</span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="text-xs font-medium rounded-lg px-3 py-2 outline-none cursor-pointer"
          style={{
            background: "var(--surface-card)",
            border: "1px solid var(--border)",
            color: "var(--text-primary)",
          }}
        >
          <option value="relevance">İlgililik</option>
          <option value="name">İsim (A-Z)</option>
          <option value="price-asc">Fiyat (Düşük→Yüksek)</option>
          <option value="price-desc">Fiyat (Yüksek→Düşük)</option>
        </select>
      </div>

      {/* View toggle */}
      <div
        className="flex p-1 rounded-xl gap-1"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border)" }}
      >
        {([["grid", "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"], ["list", "M4 6h16M4 10h16M4 14h16M4 18h16"]] as [ViewMode, string][]).map(([v, path]) => (
          <button
            key={v}
            onClick={() => onViewChange(v)}
            className="p-2 rounded-lg transition-all"
            style={
              view === v
                ? { background: "var(--navy)", color: "white" }
                : { color: "var(--text-muted)" }
            }
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={path} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
