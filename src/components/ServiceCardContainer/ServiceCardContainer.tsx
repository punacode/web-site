"use client";
import Service from "@/types/services.types";
import React, { useEffect, useRef } from "react";
import ServiceTab from "../ServiceTab/ServiceTab";
import ServiceCard from "../ServiceCard/ServiceCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ServiceCardContainerParams = {
  services: Service[];
};

gsap.registerPlugin(ScrollTrigger);

export default function ServiceCardContainer({
  services,
}: ServiceCardContainerParams) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const containerElem = containerRef.current;
    const cardElems = cardsRef.current;

    if (!containerElem || cardElems.length === 0) return;

    // Animación del contenedor
    gsap.fromTo(
      containerElem,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerElem,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );

    // Animación de cada card
    gsap.fromTo(
      cardElems,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: containerElem,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <article
      id="cards-container"
      ref={containerRef}
      className="w-[95%] mx-auto"
    >
      {services?.map((service, index) => (
        <div
          className="service-card"
          key={service.name || index}
          ref={(el) => {
            if (el) cardsRef.current[index] = el;
          }}
        >
          <ServiceTab service={service} index={index} />
          <ServiceCard service={service} />
        </div>
      ))}
    </article>
  );
}
