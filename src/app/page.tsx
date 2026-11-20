import { CommunityAction } from "@/components/home/community-action";
import FeaturedEvents from "@/components/home/FeaturedEvents";
import { HeroSection } from "@/components/home/hero-section";
import { InspiringStories } from "@/components/home/inspiring-stories";
import { JoinCTA } from "@/components/home/join-cta";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { PlatformFeatures } from "@/components/home/platform-features";
import { StatisticsSection } from "@/components/home/statistics-section";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />
        <StatisticsSection />
        <FeaturedEvents />
        <PlatformFeatures />
        <CommunityAction />
        <InspiringStories />
        <JoinCTA />
        <NewsletterSection />
      </main>
    </>
  );
}
