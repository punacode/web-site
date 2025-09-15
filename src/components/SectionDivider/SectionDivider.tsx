"use client";
import { useTheme } from "@/contexts/themeContext";
import React from "react";

import "./sectionDivider.css";

type SectionDividerParams = {
  firstWord: string;
  secondWord: string;
};

export default function SectionDivider({
  firstWord,
  secondWord,
}: SectionDividerParams) {
  const { theme } = useTheme();

  return (
    <article id="title-divider-container" className="w-[95%] flex justify-center font-bold text-center gap-x-2">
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
