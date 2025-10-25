"use client";
import type Service from "@/types/services.types";
import Image from "next/image";
import React, { useState } from "react";
import { useTheme } from "@/contexts/themeContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./serviceCard.css";

type ServiceCardParams = {
  service: Service;
};

gsap.registerPlugin(ScrollTrigger);

export default function ServiceCard({ service }: ServiceCardParams) {
  const { theme } = useTheme();

  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <article
      id="card"
      className={`${theme === "light" ? "light shadow-black2" : "dark shadow-white2"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={!isHovered ? service.img : service.hoverImg}
        alt={service.name}
        width={80}
        height={80}
      />
      <h2 className="font-spartan font-medium">{service.name}</h2>
      <p>{service.description}</p>
      <ul>
        {service.labels.map((label, index) => (
          <li key={index}>
            <span id="marker">•</span>
            {label}
          </li>
        ))}
      </ul>
    </article>
  );
}
