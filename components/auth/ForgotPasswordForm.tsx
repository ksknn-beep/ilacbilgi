"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Geçerli bir e-posta adresi girin.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--surface)", paddingTop: "4rem" }}>
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: "var(--navy)", color: "white" }}>İB</div>
          <span className="font-semibold text-lg" style={{ color: "var(--navy)" }}>İlaç<span style={{ color: "var(--teal)" }}>Bilgi</span></span>
        </Link>

        {sent ? (
          <div className="text-center">
            <div
              className="w-18 h-18 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "linear-gradient(135deg, var(--teal), var(--teal-dark))", boxShadow: "0 8px 32px rgba(0,201,167,0.3)" }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--navy)" }}>E-posta Gönderildi</h2>
            <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>
              <strong>{email}</strong> adresine şifre sıfırlama bağlantısı gönderdik.
            </p>
            <p className="text-xs mb-8" style={{ color: "var(--text-muted)" }}>
              E-posta gelmedi mi? Spam klasörünü kontrol edin veya birkaç dakika bekleyin.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setSent(false)}
                className="w-full py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                style={{ border: "1.5px solid var(--border)", color: "var(--navy)" }}
              >
                Tekrar Gönder
              </button>
              <Link
                href="/giris"
                className="w-full py-3 rounded-xl text-sm font-bold text-white text-center"
                style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))", boxShadow: "0 3px 16px rgba(11,79,108,0.3)" }}
              >
                Giriş Sayfasına Dön
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--navy)" }}>Şifremi Unuttum</h1>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                E-posta adresinizi girin, şifre sıfırlama bağlantısı gönderelim.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>E-posta</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="ali@hastane.com"
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    fontSize: "14px",
                    borderRadius: "12px",
                    border: `1.5px solid ${error ? "#E74C3C" : "var(--border)"}`,
                    background: "var(--surface)",
                    color: "var(--text-primary)",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
                {error && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
                style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))", boxShadow: "0 3px 16px rgba(11,79,108,0.3)" }}
              >
                {loading && (
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" /><path d="M12 2a10 10 0 0110 10" />
                  </svg>
                )}
                {loading ? "Gönderiliyor..." : "Sıfırlama Bağlantısı Gönder"}
              </button>
            </form>

            <p className="text-center text-sm mt-6" style={{ color: "var(--text-secondary)" }}>
              <Link href="/giris" className="font-semibold" style={{ color: "var(--navy)" }}>← Giriş sayfasına dön</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
