import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ServiceDirectionsGrid } from "@/components/home/ServiceDirectionsGrid";
import { AdvantagesSection } from "@/components/home/AdvantagesSection";
import { AboutPhilosophySection } from "@/components/home/AboutPhilosophySection";
import { EquipmentCarousel } from "@/components/home/EquipmentCarousel";
import { ClinicShowcaseSection } from "@/components/home/ClinicShowcaseSection";
import { SpecialistsCarousel } from "@/components/home/SpecialistsCarousel";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { ReviewsAndContactsSection } from "@/components/home/ReviewsAndContactsSection";
import { PromosSection } from "@/components/home/PromosSection";
import { SeoExpandableSection } from "@/components/home/SeoExpandableSection";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <ServiceDirectionsGrid />
      <AdvantagesSection />
      <AboutPhilosophySection />
      <EquipmentCarousel />
      <ClinicShowcaseSection />
      <SpecialistsCarousel />
      <BeforeAfterSection />
      <ReviewsAndContactsSection />
      <PromosSection />
      <SeoExpandableSection />
    </>
  );
}
