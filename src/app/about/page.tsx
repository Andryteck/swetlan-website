import type { Metadata } from "next";
import { AboutPhilosophySection } from "@/components/home/AboutPhilosophySection";
import { AdvantagesSection } from "@/components/home/AdvantagesSection";
import { EquipmentCarousel } from "@/components/home/EquipmentCarousel";
import { ReviewsAndContactsSection } from "@/components/home/ReviewsAndContactsSection";

export const metadata: Metadata = {
  title: "О центре — Swetlan Aesthetics Минск",
  description:
    "История, стандарты качества, лицензионное оборудование Sfera Tube и MegaSun, отзывы клиентов и философия центра эстетической косметологии Swetlan Aesthetics.",
};

export default function AboutPage() {
  return (
    <div>
      <AboutPhilosophySection />
      <AdvantagesSection />
      <EquipmentCarousel />
      <ReviewsAndContactsSection />
    </div>
  );
}
