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

export default function DrugCard({ drug }: { drug: DrugResult }) {
  const [hovered, setHovered] = useState(false);
  const rx = rxColors[drug.prescriptionType];

  return (
    <Link
      href={`/ilac/${drug.id}`}
      className="flex flex-col rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: "var(--surface-card)",
        border: `1px solid ${hovered ? "rgba(0,201,167,0.3)" : "var(--border)"}`,
        boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-card)",
        transform: hovered ? "translateY(-3px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent */}
      <div
        className="h-0.5 transition-opacity duration-200"
        style={{
          background: "linear-gradient(90deg, var(--teal), var(--navy-light))",
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ background: statusDot[drug.status] + "18", color: statusDot[drug.status] }}
          >
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: statusDot[drug.status] }} />
            {drug.status.charAt(0).toUpperCase() + drug.status.slice(1)}
          </span>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: rx.bg, color: rx.text }}
          >
            {drug.prescriptionType}
          </span>
          {drug.sgk && (
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(0,201,167,0.1)", color: "var(--teal-dark)", border: "1px solid rgba(0,201,167,0.2)" }}
            >
              SGK
            </span>
          )}
        </div>

        {/* Name */}
        <div>
          <h3 className="text-sm font-semibold leading-snug mb-0.5" style={{ color: "var(--text-primary)" }}>
            {drug.name}
          </h3>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{drug.genericName}</p>
        </div>

        {/* Meta */}
        <div className="flex flex-col gap-1.5 flex-1">
          {[
            { label: "Firma", value: drug.manufacturer },
            { label: "Form", value: drug.form },
            { label: "Güç", value: drug.strength },
            { label: "ATC", value: drug.atcCode },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{item.label}</span>
              <span className="text-xs font-medium text-right truncate max-w-[60%]" style={{ color: "var(--text-secondary)" }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {drug.price ? (
            <span className="text-base font-bold" style={{ color: "var(--navy)" }}>
              ₺{drug.price.toFixed(2)}
            </span>
          ) : (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Fiyat yok</span>
          )}
          <span
            className="flex items-center gap-1 text-xs font-semibold transition-all duration-150"
            style={{ color: "var(--teal-dark)" }}
          >
            Detay
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: hovered ? "translateX(2px)" : "none", transition: "transform 0.15s" }}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
