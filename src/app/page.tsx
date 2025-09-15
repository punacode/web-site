import CardsSection from "@/components/CardsSection/CardsSection";
import HomeImg from "@/components/HomeImg/HomeImg";
import Projects from "@/components/Projects/Projects";
import SloganHome from "@/components/SloganHome/SloganHome";

export default function Home() {
  return (
    <main className="w-full">
        <HomeImg />
        <SloganHome />
        <CardsSection />
        <Projects />
    </main>
  );
}
