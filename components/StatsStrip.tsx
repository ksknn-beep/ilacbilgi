"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  {
    value: 15000,
    suffix: "+",
    label: "İlaç Kaydı",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    value: 95000,
    suffix: "+",
    label: "Aylık Sorgu",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    value: 8500,
    suffix: "+",
    label: "Sağlık Profesyoneli",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    value: 99.8,
    suffix: "%",
    label: "Uptime Garantisi",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    const steps = 60;
    const step = target / steps;
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const eased = target * (1 - Math.pow(1 - frame / steps, 3));
      setCurrent(Math.min(eased, target));
      if (frame >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, duration, start]);

  return current;
}

function StatItem({ stat, animate }: { stat: Stat; animate: boolean }) {
  const val = useCountUp(stat.value, 1800, animate);
  const display =
    stat.value < 100
      ? val.toFixed(1)
      : Math.round(val).toLocaleString("tr-TR");

  return (
    <div className="flex flex-col items-center gap-2 px-6 py-8 text-center">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-1"
        style={{ background: "rgba(0,201,167,0.12)", color: "var(--teal)" }}
      >
        {stat.icon}
      </div>
      <div
        className="text-3xl sm:text-4xl font-bold tabular-nums"
        style={{ color: "var(--navy)" }}
      >
        {display}
        <span style={{ color: "var(--teal)" }}>{stat.suffix}</span>
      </div>
      <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-4"
      style={{ background: "var(--surface-card)" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 60%, var(--navy-light) 100%)",
            boxShadow: "0 4px 32px rgba(11,79,108,0.2)",
          }}
        >
          {/* Subtle teal glow top-right */}
          <div
            className="relative"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 80% at 90% 0%, rgba(0,201,167,0.15) 0%, transparent 60%)",
            }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-white">
                  <StatItem stat={stat} animate={visible} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
