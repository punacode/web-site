import CardsSection from "@/components/CardsSection/CardsSection";
import CTA from "@/components/CTA/CTA";
import HomeImg from "@/components/HomeImg/HomeImg";
import Projects from "@/components/Projects/Projects";

export default function Home() {

  return (
    <main className="w-full">
      <HomeImg />
      <CardsSection />
      <Projects />
      <CTA />
    </main>
  );
}
