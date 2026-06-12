import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import ToolsGrid from "@/components/ToolsGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <StatsStrip />
        <ToolsGrid />
      </main>
      <Footer />
    </>
  );
}
