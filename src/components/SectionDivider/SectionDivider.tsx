"use client";
import { useTheme } from "@/contexts/themeContext";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./sectionDivider.css";

type SectionDividerParams = {
  firstWord: string;
  secondWord: string;
};

gsap.registerPlugin(ScrollTrigger);

export default function SectionDivider({
  firstWord,
  secondWord,
}: SectionDividerParams) {
  const { theme } = useTheme();
  const titleArticle = useRef<HTMLElement>(null);
  useEffect(() => {
    const titleRef = titleArticle.current;
    if(!titleRef) return;
    gsap.fromTo(titleRef, {
      opacity: 0,
      y: 20
    },{
      opacity: 1,
      y: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: titleRef,
        start: "top 95%",
        toggleActions: "play none none none"
      }
    })
  },[]);

  return (
    <article id="title-divider-container" className="w-[95%] flex justify-center font-bold text-center gap-x-2" ref={titleArticle}>
      <h1
        className={`font-alef ${
          theme === "light"
            ? "text-darkGray text-shadow-titleBlack"
            : "text-whiteSmoke text-shadow-golden"
        }`}
      >
        {firstWord}
      </h1>
      <h1
        className={`font-alef text-redTomato ${
          theme === "light" ? "text-shadow-title" : "text-shadow-white"
        }`}
      >
        {secondWord}
      </h1>
    </article>
  );
}
