import React from "react";

import services from "@/constants/cards";
import SectionDivider from "../SectionDivider/SectionDivider";

import "./cardsSection.css";

import { TabProvider } from "@/contexts/tabContext";
import ServiceCardContainer from "../ServiceCardContainer/ServiceCardContainer";

export default function CardsSection() {
  return (
    <section id="our-services-section" className="mt-44 items-center">
      <SectionDivider firstWord="NUESTROS" secondWord="SERVICIOS" />
      <TabProvider>
        <ServiceCardContainer services={services}/>
      </TabProvider>
    </section>
  );
}