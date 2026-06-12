"use client";

import { useState } from "react";
import { searchATC, getChildren, ATC_MAP } from "@/lib/mockATC";
import type { ATCNode } from "@/lib/mockATC";

const LEVEL_COLORS = ["#E3F5EF", "#E6F1FB", "#F0EAF8", "#FEF3E2", "#FEE9E9"];
const LEVEL_TEXT = ["var(--teal-dark)", "#185FA5", "#6C3483", "#D35400", "#C0392B"];
const LEVEL_LABELS = ["Anatomik Grup", "Terapötik Alt Grup", "Farmakolojik Alt Grup", "Kimyasal Alt Grup", "Kimyasal Madde"];

function ATCCard({ node, onClick, active }: { node: ATCNode; onClick: () => void; active: boolean }) {
  const levelIdx = node.level - 1;
  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-xl px-4 py-3.5 flex items-center gap-3 transition-all hover:shadow-md"
      style={{
        background: active ? LEVEL_COLORS[levelIdx] : "var(--surface-card)",
        border: `1.5px solid ${active ? LEVEL_TEXT[levelIdx] + "40" : "var(--border)"}`,
        boxShadow: active ? "var(--shadow-hover)" : "var(--shadow-card)",
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-sm"
        style={{ background: LEVEL_COLORS[levelIdx], color: LEVEL_TEXT[levelIdx] }}
      >
        {node.code}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{node.name}</p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{LEVEL_LABELS[levelIdx]} · {node.drugCount} ürün</p>
      </div>
      {node.children && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ color: active ? LEVEL_TEXT[levelIdx] : "var(--text-muted)", transform: active ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      )}
    </button>
  );
}

export default function ATCBrowser() {
  const [query, setQuery] = useState("");
  const [breadcrumb, setBreadcrumb] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const isSearching = query.trim().length > 0;
  const searchResults = isSearching ? searchATC(query) : null;

  const currentNodes: ATCNode[] = isSearching
    ? (searchResults ?? [])
    : breadcrumb.length === 0
    ? searchATC("").filter((n) => n.level === 1)
    : getChildren(breadcrumb[breadcrumb.length - 1]);

  const navigate = (node: ATCNode) => {
    if (node.children) {
      setBreadcrumb((b) => [...b, node.code]);
      setSelected(null);
    } else {
      setSelected(node.code);
    }
  };

  const goBack = (index: number) => {
    setBreadcrumb((b) => b.slice(0, index));
    setSelected(null);
  };

  const selectedNode = selected ? ATC_MAP[selected] : null;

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
            onChange={(e) => { setQuery(e.target.value); setBreadcrumb([]); setSelected(null); }}
            placeholder="ATC kodu veya grup adı (örn: J01, Antibiyotik, Statin...)"
            className="flex-1 py-3 pr-4 text-sm outline-none bg-transparent font-mono"
            style={{ color: "var(--text-primary)" }}
          />
          {query && (
            <button onClick={() => setQuery("")} className="pr-3" style={{ color: "var(--text-muted)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          )}
        </div>

        {/* Level legend */}
        <div className="flex flex-wrap gap-2">
          {LEVEL_LABELS.map((l, i) => (
            <div key={l} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded" style={{ background: LEVEL_COLORS[i] }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Düzey {i + 1}: {l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-6">
        {/* Tree panel */}
        <div className="flex-1 min-w-0">
          {/* Breadcrumb */}
          {!isSearching && breadcrumb.length > 0 && (
            <div className="flex items-center flex-wrap gap-1 mb-4">
              <button onClick={() => goBack(0)} className="text-xs font-semibold hover:underline" style={{ color: "var(--teal-dark)" }}>
                Tümü
              </button>
              {breadcrumb.map((code, idx) => (
                <span key={code} className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--text-muted)" }}>
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                  <button
                    onClick={() => goBack(idx + 1)}
                    className="text-xs font-semibold hover:underline font-mono"
                    style={{ color: idx === breadcrumb.length - 1 ? "var(--navy)" : "var(--teal-dark)" }}
                  >
                    {code}
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Nodes grid */}
          {currentNodes.length === 0 ? (
            <div className="rounded-2xl p-10 text-center" style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>Sonuç bulunamadı.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentNodes.map((node) => (
                <ATCCard
                  key={node.code}
                  node={node}
                  active={selected === node.code || breadcrumb.includes(node.code)}
                  onClick={() => navigate(node)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selectedNode && (
          <div className="w-72 flex-shrink-0 hidden lg:block">
            <div
              className="rounded-2xl p-5 sticky top-24"
              style={{ background: "var(--surface-card)", border: "1.5px solid var(--border)", boxShadow: "var(--shadow-hover)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm mb-4"
                style={{ background: LEVEL_COLORS[(selectedNode.level - 1)], color: LEVEL_TEXT[selectedNode.level - 1] }}
              >
                {selectedNode.code}
              </div>
              <h3 className="text-base font-bold mb-1" style={{ color: "var(--navy)" }}>{selectedNode.name}</h3>
              <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>{LEVEL_LABELS[selectedNode.level - 1]}</p>

              <div className="flex flex-col gap-2">
                {[
                  ["ATC Kodu", selectedNode.code],
                  ["Düzey", `${selectedNode.level} / 5`],
                  ["Ürün Sayısı", selectedNode.drugCount.toString()],
                  ...(selectedNode.parent ? [["Üst Grup", selectedNode.parent]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2 text-xs" style={{ borderBottom: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text-muted)" }}>{k}</span>
                    <span className="font-mono font-semibold" style={{ color: "var(--text-secondary)" }}>{v}</span>
                  </div>
                ))}
              </div>

              {selectedNode.level === 5 && (
                <a
                  href={`/etken-madde#${selectedNode.code}`}
                  className="mt-4 w-full py-2.5 rounded-xl text-xs font-bold text-center block transition-all hover:opacity-90"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--navy)" }}
                >
                  Etken Madde Detayı →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
