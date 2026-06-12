"use client";

import Link from "next/link";
import { useState } from "react";
import type { DrugResult } from "@/lib/mockSearchResults";

const rxColors: Record<string, { bg: string; text: string }> = {
  Normal: { bg: "#EAF5EA", text: "#1E7A1E" },
  Kırmızı: { bg: "#FEE9E9", text: "#C0392B" },
  Turuncu: { bg: "#FEF3E2", text: "#D35400" },
  Yeşil: { bg: "#E3F5EF", text: "#1A7A5E" },
  Mor: { bg: "#F0EAF8", text: "#6C3483" },
};

const statusDot: Record<string, string> = {
  aktif: "#00A98A",
  pasif: "#8FA5B0",
  askıda: "#E67E22",
};

export default function DrugListRow({ drug }: { drug: DrugResult }) {
  const [hovered, setHovered] = useState(false);
  const rx = rxColors[drug.prescriptionType];

  return (
    <Link
      href={`/ilac/${drug.id}`}
      className="flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-150"
      style={{
        background: "var(--surface-card)",
        border: `1px solid ${hovered ? "rgba(0,201,167,0.3)" : "var(--border)"}`,
        boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-card)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Status indicator */}
      <div
        className="w-2 h-10 rounded-full flex-shrink-0"
        style={{ background: statusDot[drug.status] + "40", borderLeft: `3px solid ${statusDot[drug.status]}` }}
      />

      {/* Name + generic */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>
          {drug.name}
        </h3>
        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{drug.genericName}</p>
      </div>

      {/* Manufacturer */}
      <div className="hidden sm:block w-32 flex-shrink-0">
        <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{drug.manufacturer}</p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{drug.country}</p>
      </div>

      {/* Form + strength */}
      <div className="hidden md:block w-36 flex-shrink-0">
        <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{drug.form}</p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{drug.strength}</p>
      </div>

      {/* Badges */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: rx.bg, color: rx.text }}
        >
          {drug.prescriptionType}
        </span>
        {drug.sgk && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full hidden sm:block"
            style={{ background: "rgba(0,201,167,0.1)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
          >
            SGK
          </span>
        )}
      </div>

      {/* Price */}
      <div className="hidden sm:block w-20 text-right flex-shrink-0">
        {drug.price ? (
          <p className="text-sm font-bold" style={{ color: "var(--navy)" }}>₺{drug.price.toFixed(2)}</p>
        ) : (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>—</p>
        )}
      </div>

      {/* Arrow */}
      <svg
        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        style={{
          color: hovered ? "var(--teal)" : "var(--text-muted)",
          transition: "all 0.15s",
          transform: hovered ? "translateX(2px)" : "none",
          flexShrink: 0,
        }}
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
