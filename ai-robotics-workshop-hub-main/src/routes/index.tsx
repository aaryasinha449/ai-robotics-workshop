import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { HeroSection } from "@/components/HeroSection";
import { WorkshopDetails } from "@/components/WorkshopDetails";
import { LearningOutcomes } from "@/components/LearningOutcomes";
import { FAQSection } from "@/components/FAQSection";
import { RegistrationForm } from "@/components/RegistrationForm";
import { Footer } from "@/components/Footer";
import { StatisticsSection } from "@/components/StatisticsSection";
import { WhyParentsChooseSection } from "@/components/WhyParentsChooseSection";
import { CountdownSection } from "@/components/CountdownSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI & Robotics Summer Workshop for Kids (8–14) | RoboMinds Academy" },
      {
        name: "description",
        content:
          "Join our 4-week online AI & Robotics Summer Workshop for kids aged 8–14. Hands-on projects, live mentors, certificate. Starts 15 July 2026. ₹2,999 only.",
      },
      { property: "og:title", content: "AI & Robotics Summer Workshop for Kids" },
      {
        property: "og:description",
        content:
          "A 4-week online workshop exploring AI, coding & robotics through fun hands-on projects.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const scrollToRegister = useCallback(() => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="min-h-screen scroll-smooth bg-background">
      <HeroSection onEnrollClick={scrollToRegister} />
      <StatisticsSection />
      <WorkshopDetails />
      <WhyParentsChooseSection />
      <LearningOutcomes />
      <FAQSection />
      <CountdownSection onEnrollClick={scrollToRegister} />
      <RegistrationForm />
      <Footer />
    </main>
  );
}
