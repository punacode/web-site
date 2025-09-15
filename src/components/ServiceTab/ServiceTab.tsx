"use client";
import { useTheme } from "@/contexts/themeContext";
import Image from "next/image";
import ServiceCard from "@/types/services.types";
import React from "react";
import './serviceTab.css'
import { useTab } from "@/contexts/tabContext";

type ServiceTabParams = {
  service: ServiceCard;
  index: number;
};

export default function ServiceTab({ service, index }: ServiceTabParams) {
  const { theme } = useTheme();
  const { activeTab, toggleTab } = useTab();
  const isActive = activeTab === index;

  return (
    <article 
      onClick={() => toggleTab(index)} 
      className={`
        service-tab 
        ${theme === "light" ? "light" : "dark"}
        ${isActive ? "active" : ""}
        transition-all duration-300 ease-in-out
        shadow-black2
      `}
    >
      <div className="flex items-center gap-4">
        <Image 
          src={isActive ? service.hoverImg : service.img} 
          alt={service.name} 
          width={!isActive ? 40 : 80} 
          height={!isActive ? 40 : 80}
          className="transition-all duration-300"
        />
        <span id="tab-head" className="flex-1">
          <h2 className={`
            font-spartan
            transition-all duration-300
            ${isActive ? "text-md w-full text-center my-2" : "text-base truncate w-[70%]"}
          `}>
            {service.name}
          </h2>
          {!isActive && <h4 id="more" className="transition-colors duration-300">Ver más</h4>}
        </span>
      </div>

      {isActive && (
        <div 
          id="tab-content"
          className="animate-[slideDown_0.3s_ease-out_forwards] pt-4"
        >
          <p className="mb-4">{service.description}</p>
          <ul className="space-y-2">
            {service.labels.map((label, index) => (
              <li key={index} className="flex items-center">
                <span id="marker" className="transition-colors duration-300">•</span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}