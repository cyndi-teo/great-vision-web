import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { ProgrammesSection } from "@/components/home/ProgrammesSection";
import { AdoptStudentSection } from "@/components/home/AdoptStudentSection";
import { SuccessStoriesSection } from "@/components/home/SuccessStoriesSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";

export default function HomePage() {
  return (
    <main id="home">
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <ProgrammesSection />
      <AdoptStudentSection />
      <SuccessStoriesSection />
      <ActivitiesSection />
    </main>
  );
}
