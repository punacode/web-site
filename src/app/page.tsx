import CardsSection from "@/components/CardsSection/CardsSection";
import SloganHome from "@/components/SloganHome/SloganHome";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Image className="w-full pt-10 object-cover" src={"/images/home-img-light.png"} alt={"Puna Code"} width={3000} height={100}/>
      <SloganHome />
      <CardsSection />
    </main>
  );
}
 