import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchPage from "@/components/search/SearchPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İlaç Sorgula — İlaçBilgi",
  description: "15.000+ ilaç arasında ara. Filtrele, karşılaştır, detaylı bilgiye eriş.",
};

export default function IlacSorgulaPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1" style={{ background: "var(--surface)" }}>
        <Suspense fallback={<div className="flex-1" />}>
          <SearchPage />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
