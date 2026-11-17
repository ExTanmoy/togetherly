import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { StatisticsSection } from "@/components/statistics-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatisticsSection />
      </main>
    </>
  );
}
