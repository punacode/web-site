import React from "react";

import services from "@/constants/cards";
import ServiceCard from "../ServiceCard/ServiceCard";
import SectionDivider from "../SectionDivider/SectionDivider";

import "./cardsSection.css";
import ServiceTab from "../ServiceTab/ServiceTab";
import { TabProvider } from "@/contexts/tabContext";

export default function CardsSection() {
  return (
    <section id="our-services-section" className="mt-44 items-center">
      <SectionDivider firstWord="NUESTROS" secondWord="SERVICIOS" />
      <TabProvider>
      <article id="cards-container" className="w-[95%] mx-auto">
        {services?.map((service, index) => (
          <React.Fragment key={service.name || index}>
          <ServiceTab service={service} index={index} />
          <ServiceCard service={service} />
          </React.Fragment>
        ))}
      </article>
      </TabProvider>
    </section>
  );
}