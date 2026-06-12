"use client";

import { useState } from "react";
import Link from "next/link";

type Mode = "login" | "register";

const PROFESSIONS = [
  "Hekim",
  "Eczacı",
  "Hemşire",
  "Eczacı Yardımcısı",
  "Tıp Öğrencisi",
  "Eczacılık Öğrencisi",
  "Diğer Sağlık Personeli",
];

export default function AuthForm({ mode }: { mode: Mode }) {
  const isLogin = mode === "login";
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    profession: "",
    institution: "",
    phone: "",
    agree: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.email.includes("@")) errs.email = "Geçerli bir e-posta girin.";
    if (form.password.length < 8) errs.password = "Şifre en az 8 karakter olmalıdır.";
    if (!isLogin && !form.name.trim()) errs.name = "Ad Soyad zorunludur.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!form.profession) errs.profession = "Meslek seçimi zorunludur.";
    if (!form.agree) errs.agree = "Kullanım koşullarını onaylamanız gerekiyor.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLogin && step === 1) {
      if (validateStep1()) setStep(2);
      return;
    }
    if (isLogin) {
      if (!validateStep1()) return;
    } else {
      if (!validateStep2()) return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
  };

  const inputCls = (field: string) => ({
    width: "100%",
    padding: "11px 14px",
    fontSize: "14px",
    borderRadius: "12px",
    border: `1.5px solid ${errors[field] ? "#E74C3C" : "var(--border)"}`,
    background: "var(--surface)",
    color: "var(--text-primary)",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.15s",
  });

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--surface)" }}>
        <div className="w-full max-w-md text-center">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, var(--teal), var(--teal-dark))", boxShadow: "0 8px 32px rgba(0,201,167,0.35)" }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--navy)" }}>
            {isLogin ? "Giriş Başarılı!" : "Hesabınız Oluşturuldu!"}
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
            {isLogin ? "İlaçBilgi platformuna hoş geldiniz." : "Hesabınızı onaylamak için e-postanızı kontrol edin."}
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-xl text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))" }}
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--surface)", paddingTop: "4rem" }}>
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-96 flex-shrink-0 p-10"
        style={{ background: "linear-gradient(160deg, var(--navy-dark) 0%, var(--navy) 50%, var(--navy-light) 100%)" }}
      >
        <div>
          <Link href="/" className="flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold" style={{ background: "var(--teal)", color: "white" }}>İB</div>
            <span className="text-white font-semibold text-xl">İlaç<span style={{ color: "var(--teal)" }}>Bilgi</span></span>
          </Link>
          <h2 className="text-3xl font-bold text-white mb-4 leading-snug">
            {isLogin ? "Tekrar\nhoş geldiniz" : "Türkiye'nin ilaç\nbilgi platformuna\nkatılın"}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)" }} className="text-sm leading-relaxed">
            Sağlık profesyonelleri için prospektüs, etkileşim kontrolü, doz hesaplama ve daha fazlası.
          </p>
        </div>

        {/* Feature list */}
        <div className="flex flex-col gap-3">
          {[
            "15.000+ güncel ilaç kaydı",
            "A–X etkileşim risk skalası",
            "Pediatrik doz hesaplayıcı",
            "SGK geri ödeme bilgileri",
            "TİTCK onaylı prospektüsler",
          ].map((f) => (
            <div key={f} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--teal)" }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: "var(--navy)", color: "white" }}>İB</div>
            <span className="font-semibold text-lg" style={{ color: "var(--navy)" }}>İlaç<span style={{ color: "var(--teal)" }}>Bilgi</span></span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--navy)" }}>
              {isLogin ? "Giriş Yap" : step === 1 ? "Hesap Oluştur" : "Meslek Bilgileri"}
            </h1>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {isLogin
                ? "Hesabınıza giriş yapın"
                : step === 1
                ? "Kişisel bilgilerinizi girin"
                : "Mesleğinizi seçin"}
            </p>
          </div>

          {/* Step indicator for register */}
          {!isLogin && (
            <div className="flex items-center gap-3 mb-8">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                    style={
                      step >= s
                        ? { background: "var(--navy)", color: "white" }
                        : { background: "var(--border)", color: "var(--text-muted)" }
                    }
                  >
                    {step > s ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                    ) : s}
                  </div>
                  <span className="text-xs" style={{ color: step >= s ? "var(--navy)" : "var(--text-muted)", fontWeight: step >= s ? 600 : 400 }}>
                    {s === 1 ? "Hesap Bilgileri" : "Meslek Bilgileri"}
                  </span>
                  {s < 2 && <div className="w-8 h-px" style={{ background: "var(--border)" }} />}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Step 1 fields */}
            {(isLogin || step === 1) && (
              <>
                {!isLogin && (
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>Ad Soyad</label>
                    <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Dr. Ali Yılmaz" style={inputCls("name")} />
                    {errors.name && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{errors.name}</p>}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>E-posta</label>
                  <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="ali@hastane.com" style={inputCls("email")} />
                  {errors.email && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>Şifre</label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => set("password", e.target.value)}
                      placeholder="En az 8 karakter"
                      style={{ ...inputCls("password"), paddingRight: "44px" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {showPass
                          ? <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
                          : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                        }
                      </svg>
                    </button>
                  </div>
                  {errors.password && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{errors.password}</p>}
                </div>
                {isLogin && (
                  <div className="flex justify-end">
                    <Link href="/sifremi-unuttum" className="text-xs font-semibold" style={{ color: "var(--teal-dark)" }}>
                      Şifremi Unuttum
                    </Link>
                  </div>
                )}
              </>
            )}

            {/* Step 2 fields */}
            {!isLogin && step === 2 && (
              <>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>Meslek *</label>
                  <select
                    value={form.profession}
                    onChange={(e) => set("profession", e.target.value)}
                    style={{ ...inputCls("profession"), appearance: "none", cursor: "pointer" }}
                  >
                    <option value="">Mesleğinizi seçin</option>
                    {PROFESSIONS.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.profession && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{errors.profession}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>Kurum / Hastane <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(opsiyonel)</span></label>
                  <input value={form.institution} onChange={(e) => set("institution", e.target.value)} placeholder="Hacettepe Üniversitesi Hastanesi" style={inputCls("institution")} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>Telefon <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(opsiyonel)</span></label>
                  <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+90 5xx xxx xx xx" style={inputCls("phone")} />
                </div>
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
                      style={{ background: form.agree ? "var(--navy)" : "var(--surface)", border: `1.5px solid ${errors.agree ? "#E74C3C" : form.agree ? "var(--navy)" : "var(--border)"}` }}
                      onClick={() => set("agree", !form.agree)}
                    >
                      {form.agree && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>}
                    </div>
                    <span className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      <Link href="/kosullar" className="font-semibold" style={{ color: "var(--navy)" }}>Kullanım Koşulları</Link>
                      {" "}ve{" "}
                      <Link href="/gizlilik" className="font-semibold" style={{ color: "var(--navy)" }}>Gizlilik Politikası</Link>
                      &apos;nı okudum ve onaylıyorum. Bu platformun tıbbi tavsiye amaçlı olmadığını anlıyorum.
                    </span>
                  </label>
                  {errors.agree && <p className="text-xs mt-1" style={{ color: "#E74C3C" }}>{errors.agree}</p>}
                </div>
              </>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all mt-2 disabled:opacity-70 flex items-center justify-center gap-2"
              style={{
                background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                boxShadow: "0 3px 16px rgba(11,79,108,0.3)",
              }}
            >
              {loading ? (
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0110 10" />
                </svg>
              ) : null}
              {loading
                ? "İşleniyor..."
                : isLogin
                ? "Giriş Yap"
                : step === 1
                ? "Devam Et →"
                : "Hesap Oluştur"}
            </button>

            {/* Social login */}
            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>veya</span>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
            </div>
            <button
              type="button"
              className="w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2.5 transition-all hover:bg-slate-50"
              style={{ border: "1.5px solid var(--border)", color: "var(--text-primary)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google ile {isLogin ? "Giriş Yap" : "Kaydol"}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: "var(--text-secondary)" }}>
            {isLogin ? (
              <>Hesabınız yok mu? <Link href="/kayit" className="font-semibold" style={{ color: "var(--navy)" }}>Ücretsiz Kaydol</Link></>
            ) : (
              <>Zaten hesabınız var mı? <Link href="/giris" className="font-semibold" style={{ color: "var(--navy)" }}>Giriş Yap</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
