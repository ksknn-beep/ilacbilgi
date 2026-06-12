"use client";

import { useState } from "react";
import type { Interaction } from "@/lib/mockInteractions";
import { RISK_META } from "@/lib/mockInteractions";

const onsetLabels = { hızlı: "Hızlı başlangıç", yavaş: "Yavaş başlangıç", değişken: "Değişken" };
const severityLabels = { hafif: "Hafif", orta: "Orta", ciddi: "Ciddi", "çok ciddi": "Çok Ciddi" };
const documentationColors = {
  mükemmel: { bg: "#EAF5EA", text: "#1E7A1E" },
  iyi: { bg: "#E3F5EF", text: "#1A7A5E" },
  orta: { bg: "#FEF3E2", text: "#D35400" },
  zayıf: { bg: "#FEE9E9", text: "#C0392B" },
};

export default function InteractionCard({ interaction: ix }: { interaction: Interaction }) {
  const [open, setOpen] = useState(true);
  const meta = RISK_META[ix.level];
  const docColor = documentationColors[ix.documentation];

  return (
    <div
      className="rounded-2xl overflow-hidden transition-shadow duration-200"
      style={{
        background: "var(--surface-card)",
        border: `1.5px solid ${meta.border}`,
        boxShadow: `0 2px 16px ${meta.color}18`,
      }}
    >
      {/* Header */}
      <button
        className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors"
        onClick={() => setOpen((v) => !v)}
      >
        {/* Risk badge */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-black flex-shrink-0"
          style={{ background: meta.bg, color: meta.color, border: `1.5px solid ${meta.border}` }}
        >
          {ix.level}
        </div>

        {/* Drug pair */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              {ix.drug1}
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: "var(--text-muted)", flexShrink: 0 }}>
              <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
            </svg>
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              {ix.drug2}
            </span>
          </div>
          <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "var(--text-secondary)" }}>
            {ix.summary}
          </p>
        </div>

        {/* Severity + onset chips */}
        <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-lg"
            style={{ background: meta.bg, color: meta.color }}
          >
            {severityLabels[ix.severity]}
          </span>
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-lg"
            style={{ background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
          >
            {onsetLabels[ix.onset]}
          </span>
        </div>

        {/* Chevron */}
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{
            color: "var(--text-muted)",
            flexShrink: 0,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Expanded body */}
      {open && (
        <div
          className="px-5 pb-5 flex flex-col gap-4"
          style={{ borderTop: `1px solid ${meta.border}` }}
        >
          {/* Meta tags */}
          <div className="flex flex-wrap gap-2 pt-4">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{ background: meta.bg, color: meta.color, border: `1px solid ${meta.border}` }}
            >
              {meta.label}
            </span>
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: docColor.bg, color: docColor.text }}
            >
              Kanıt: {ix.documentation.charAt(0).toUpperCase() + ix.documentation.slice(1)}
            </span>
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: "var(--surface)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
            >
              {onsetLabels[ix.onset]}
            </span>
          </div>

          {/* Content blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <DetailBlock
              icon="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              title="Mekanizma"
              text={ix.mechanism}
              accentColor={meta.color}
            />
            <DetailBlock
              icon="M13 10V3L4 14h7v7l9-11h-7z"
              title="Klinik Etki"
              text={ix.clinicalEffect}
              accentColor={meta.color}
            />
          </div>

          {/* Management — full width, highlighted */}
          <div
            className="p-4 rounded-xl"
            style={{ background: meta.bg + "88", border: `1px solid ${meta.border}` }}
          >
            <div className="flex items-center gap-2 mb-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={meta.color} strokeWidth="2.5" strokeLinecap="round">
                <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
              </svg>
              <span className="text-xs font-bold" style={{ color: meta.color }}>Klinik Yönetim Önerisi</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {ix.management}
            </p>
          </div>

          {/* References */}
          {ix.references.length > 0 && (
            <div>
              <p className="text-xs font-semibold mb-1.5" style={{ color: "var(--text-muted)" }}>Kaynaklar</p>
              <div className="flex flex-wrap gap-2">
                {ix.references.map((ref) => (
                  <span
                    key={ref}
                    className="text-xs px-2.5 py-1 rounded-lg"
                    style={{ background: "var(--surface)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                  >
                    {ref}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DetailBlock({ icon, title, text, accentColor }: { icon: string; title: string; text: string; accentColor: string }) {
  return (
    <div
      className="p-4 rounded-xl"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round">
          <path d={icon} />
        </svg>
        <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>{title}</span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{text}</p>
    </div>
  );
}
