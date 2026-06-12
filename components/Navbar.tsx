"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "İlaç Sorgula", href: "/ilac-sorgula" },
  { label: "Etkileşim", href: "/etkilesim" },
  { label: "Doz Hesapla", href: "/doz-hesapla" },
  { label: "Prospektüs", href: "/prospektus" },
  { label: "Hakkında", href: "/hakkinda" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(11, 79, 108, 0.97)"
          : "rgba(11, 79, 108, 0.75)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: scrolled ? "0 2px 24px rgba(8,61,85,0.35)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-transform group-hover:scale-105"
              style={{ background: "var(--teal)", color: "white" }}
            >
              İB
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">
              İlaç<span style={{ color: "var(--teal)" }}>Bilgi</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/giris"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              Giriş Yap
            </Link>
            <Link
              href="/kayit"
              className="text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-150 hover:opacity-90 hover:shadow-lg"
              style={{
                background: "var(--teal)",
                color: "white",
                boxShadow: "0 2px 8px rgba(0,201,167,0.35)",
              }}
            >
              Ücretsiz Kaydol
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menü"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className="block h-0.5 bg-current transition-all duration-200 origin-center"
                style={{
                  transform: menuOpen ? "rotate(45deg) translate(3px,3px)" : "",
                }}
              />
              <span
                className="block h-0.5 bg-current transition-all duration-200"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="block h-0.5 bg-current transition-all duration-200 origin-center"
                style={{
                  transform: menuOpen ? "rotate(-45deg) translate(3px,-3px)" : "",
                }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "400px" : "0",
          background: "rgba(8, 61, 85, 0.98)",
        }}
      >
        <div className="px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 pt-2 border-t border-white/10 flex gap-3">
            <Link
              href="/giris"
              className="flex-1 text-center py-2 text-sm font-medium text-white/80 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Giriş Yap
            </Link>
            <Link
              href="/kayit"
              className="flex-1 text-center py-2 rounded-lg text-sm font-semibold"
              style={{ background: "var(--teal)", color: "white" }}
              onClick={() => setMenuOpen(false)}
            >
              Ücretsiz Kaydol
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
