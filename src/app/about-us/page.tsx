import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AboutOverviewSection } from "@/components/about/AboutOverviewSection";
import { VisionMissionSection } from "@/components/about/VisionMissionSection";
import { StoryTimelineSection } from "@/components/about/StoryTimelineSection";
import { ABOUT_HERO } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us — Great Vision Charity Association",
  description:
    "Learn about Great Vision Charity Association (Persatuan Harapan Mulia), our vision, mission, tagline, and journey since 2012.",
};

export default function AboutUsPage() {
  return (
    <main id="about-us">
      <PageHero
        badge={ABOUT_HERO.badge}
        title={ABOUT_HERO.title}
        breadcrumbs={ABOUT_HERO.breadcrumbs}
      />
      <AboutOverviewSection />
      <VisionMissionSection />
      <StoryTimelineSection />
    </main>
  );
}
