"use client";
import type ServiceCard from "@/types/services.types";
import Image from "next/image";
import React, { useState } from "react";
import "./serviceCard.css";
import { useTheme } from "@/contexts/themeContext";
type ServiceCardParams = {
  service: ServiceCard;
};

export default function ServiceCard({ service }: ServiceCardParams) {
  const { theme } = useTheme();

  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <article
      className={`service-card ${theme === 'light' ? 'light' : 'dark'} shadow-black2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={!isHovered ? service.img : service.hoverImg}
        alt={service.name}
        width={80}
        height={80}
      />
        <h2
        className="font-spartan"
      >
        {service.name}
      </h2>
      <p>
        {service.description}
      </p>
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
