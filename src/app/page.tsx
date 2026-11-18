import { CommunityAction } from "@/components/community-action";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { InspiringStories } from "@/components/inspiring-stories";
import { JoinCTA } from "@/components/join-cta";
import { Navbar } from "@/components/navbar";
import { NewsletterSection } from "@/components/newsletter-section";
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
        <NewsletterSection />
        <Footer />
      </main>
    </>
  );
}
