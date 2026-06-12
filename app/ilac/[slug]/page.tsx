import { getDrug } from "@/lib/mockDrugs";
import { SEARCH_RESULTS } from "@/lib/mockSearchResults";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DrugHero from "@/components/drug/DrugHero";
import DrugTabs from "@/components/drug/DrugTabs";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const drug = getDrug(slug);
  if (drug) {
    return {
      title: `${drug.name} — İlaçBilgi`,
      description: `${drug.name} prospektüsü, endikasyonları, kontrendikasyonları ve yan etkileri.`,
    };
  }
  const result = SEARCH_RESULTS.find((d) => d.id === slug);
  return { title: result ? `${result.name} — İlaçBilgi` : "İlaç Detayı — İlaçBilgi" };
}

export default async function DrugPage({ params }: Props) {
  const { slug } = await params;
  const drug = getDrug(slug);

  if (drug) {
    return (
      <>
        <Navbar />
        <main className="flex flex-col flex-1" style={{ background: "var(--surface)" }}>
          <DrugHero drug={drug} />
          <DrugTabs drug={drug} />
        </main>
        <Footer />
      </>
    );
  }

  // Drug exists in search index but full prospectus not yet loaded
  const result = SEARCH_RESULTS.find((d) => d.id === slug);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface)" }}>
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Mini hero */}
        <div style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))" }} className="py-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <nav className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
              <Link href="/" className="hover:text-white">Ana Sayfa</Link>
              {" / "}
              <Link href="/ilac-sorgula" className="hover:text-white">İlaç Sorgula</Link>
              {" / "}
              <span style={{ color: "rgba(255,255,255,0.8)" }}>{result?.name ?? slug}</span>
            </nav>
            <h1 className="text-2xl font-bold text-white mb-2">{result?.name ?? slug}</h1>
            {result && (
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                {result.genericName} · {result.manufacturer} · {result.strength}
              </p>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          {/* Summary card if search data available */}
          {result && (
            <div
              className="rounded-2xl p-6 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-card)" }}
            >
              {[
                ["ATC Kodu", result.atcCode],
                ["Form", result.form],
                ["Güç", result.strength],
                ["Üretici", result.manufacturer],
                ["Ülke", result.country],
                ["Kategori", result.category],
                ["SGK", result.sgk ? "✓ Kapsam dahilinde" : "✗ SGK dışı"],
                ["Durum", result.status === "aktif" ? "Aktif" : result.status === "pasif" ? "Pasif" : "Askıda"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{k}</p>
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{v}</p>
                </div>
              ))}
            </div>
          )}

          {/* Coming soon */}
          <div
            className="rounded-2xl p-10 text-center"
            style={{ background: "var(--surface-card)", border: "2px dashed var(--border)" }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "rgba(0,201,167,0.1)", border: "1px solid rgba(0,201,167,0.25)" }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--navy)" }}>
              Prospektüs Yakında Eklenecek
            </h2>
            <p className="text-sm leading-relaxed max-w-md mx-auto mb-6" style={{ color: "var(--text-secondary)" }}>
              Bu ilacın tam prospektüs bilgileri (endikasyonlar, kontrendikasyonlar, yan etkiler, doz bilgileri) çok yakında sisteme eklenecektir.
              Şu an için temel ilaç bilgilerini yukarıda inceleyebilirsiniz.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/ilac-sorgula"
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, var(--navy), var(--navy-light))" }}
              >
                İlaç Aramaya Dön
              </Link>
              <Link
                href="/etkilesim"
                className="px-5 py-2.5 rounded-xl text-sm font-bold"
                style={{ border: "1.5px solid var(--border)", color: "var(--navy)" }}
              >
                Etkileşim Kontrol Et
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
