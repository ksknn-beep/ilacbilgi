"use client";

import { useRef, useState } from "react";

interface Props {
  query: string;
  onChange: (q: string) => void;
}

const SUGGESTIONS = ["Augmentin", "Amoksisilin", "Aspirin", "Metformin", "Atorvastatin", "Losartan", "Omeprazol", "Klaritromisin"];

export default function SearchBar({ query, onChange }: Props) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = query.length >= 1
    ? SUGGESTIONS.filter((s) => s.toLowerCase().startsWith(query.toLowerCase())).slice(0, 5)
    : [];

  return (
    <div className="relative max-w-2xl">
      <div
        className="flex items-center rounded-2xl transition-all duration-200"
        style={{
          background: "rgba(255,255,255,0.98)",
          boxShadow: focused
            ? "0 0 0 3px rgba(0,201,167,0.4), 0 8px 32px rgba(8,61,85,0.25)"
            : "0 4px 24px rgba(8,61,85,0.3)",
        }}
      >
        <div className="pl-5 pr-3" style={{ color: "var(--navy)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="İlaç adı veya etken madde ara..."
          className="flex-1 py-3.5 pr-3 text-sm outline-none bg-transparent"
          style={{ color: "var(--text-primary)" }}
          autoComplete="off"
        />
        {query && (
          <button
            onClick={() => { onChange(""); inputRef.current?.focus(); }}
            className="px-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
        <div className="m-1.5">
          <button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)" }}
          >
            Ara
          </button>
        </div>
      </div>

      {focused && suggestions.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-30"
          style={{ background: "white", boxShadow: "var(--shadow-hover)", border: "1px solid var(--border)" }}
        >
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onMouseDown={() => { onChange(s); inputRef.current?.focus(); }}
              className="w-full text-left px-5 py-2.5 text-sm flex items-center gap-3 hover:bg-slate-50 transition-colors"
              style={{ color: "var(--text-primary)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--teal)", flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
