"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

const suggestions = [
  "Aspirin",
  "Amoksisilin",
  "Metformin",
  "Losartan",
  "Atorvastatin",
  "Omeprazol",
  "Levotiroksin",
  "Parol",
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [filtered, setFiltered] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.length < 2) {
      setFiltered([]);
      return;
    }
    setFiltered(
      suggestions.filter((s) =>
        s.toLowerCase().startsWith(query.toLowerCase())
      )
    );
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/ilac-sorgula?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 50%, var(--navy-light) 100%)",
        minHeight: "560px",
        paddingTop: "6rem",
      }}
    >
      {/* Background mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 60% -10%, rgba(0,201,167,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 10% 80%, rgba(0,201,167,0.08) 0%, transparent 50%)
          `,
        }}
      />

      {/* Floating dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 3 === 0 ? "4px" : "2px",
              height: i % 3 === 0 ? "4px" : "2px",
              background:
                i % 4 === 0
                  ? "rgba(0,201,167,0.5)"
                  : "rgba(255,255,255,0.12)",
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 tracking-wide"
          style={{
            background: "rgba(0,201,167,0.15)",
            border: "1px solid rgba(0,201,167,0.35)",
            color: "var(--teal-light)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--teal)" }}
          />
          15.000+ İlaç Kaydı — Güncel TİTCK Veritabanı
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
          Türkiye&apos;nin{" "}
          <span
            style={{
              background:
                "linear-gradient(90deg, var(--teal) 0%, var(--teal-light) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Akıllı İlaç
          </span>{" "}
          <br />
          Bilgi Platformu
        </h1>

        <p
          className="text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.72)" }}
        >
          Prospektüs, etkileşim kontrolü, doz hesaplama ve daha fazlası —
          sağlık profesyonelleri için tek platformda.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative">
          <div
            className="flex items-center rounded-2xl transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.98)",
              boxShadow: focused
                ? "0 0 0 3px rgba(0,201,167,0.45), 0 8px 32px rgba(8,61,85,0.25)"
                : "0 4px 24px rgba(8,61,85,0.3)",
            }}
          >
            <div className="pl-5 pr-3 flex-shrink-0" style={{ color: "var(--navy)" }}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              placeholder="İlaç adı veya etken madde ara..."
              className="flex-1 py-4 pr-2 text-base outline-none bg-transparent placeholder-gray-400"
              style={{ color: "var(--text-primary)" }}
              autoComplete="off"
            />
            <button
              type="submit"
              className="m-1.5 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95 flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                boxShadow: "0 2px 8px rgba(11,79,108,0.4)",
              }}
            >
              Sorgula
            </button>
          </div>

          {/* Autocomplete dropdown */}
          {focused && filtered.length > 0 && (
            <div
              className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-40"
              style={{
                background: "white",
                boxShadow: "0 8px 32px rgba(11,79,108,0.18)",
                border: "1px solid var(--border)",
              }}
            >
              {filtered.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="w-full text-left px-5 py-3 text-sm hover:bg-blue-50 transition-colors flex items-center gap-3"
                  style={{ color: "var(--text-primary)" }}
                  onMouseDown={() => {
                    setQuery(s);
                    setTimeout(() => inputRef.current?.focus(), 0);
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: "var(--teal)", flexShrink: 0 }}
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                  {s}
                </button>
              ))}
            </div>
          )}
        </form>

        {/* Quick tags */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {["Antibiyotik", "Antihipertansif", "Diyabet", "Ağrı Kesici", "Kolesterol"].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z"
            fill="var(--surface)"
          />
        </svg>
      </div>
    </section>
  );
}
