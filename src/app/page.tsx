import { CommunityAction } from "@/components/community-action";
import { HeroSection } from "@/components/hero-section";
import { InspiringStories } from "@/components/inspiring-stories";
import { JoinCTA } from "@/components/join-cta";
import { Navbar } from "@/components/navbar";
import { PlatformFeatures } from "@/components/platform-features";
import { StatisticsSection } from "@/components/statistics-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatisticsSection />
        <PlatformFeatures />
        <CommunityAction />
        <InspiringStories />
        <JoinCTA />
      </main>
    </>
  );
}
