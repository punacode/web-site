"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Project } from "@/types/projects.types";
import { useTheme } from "@/contexts/themeContext";

import './carousel.css'

type CarouselParams = {
  projects: Project[];
};

export default function Carousel({ projects }: CarouselParams) {
  const [page, setPage] = useState<number>(0);

  const {theme} = useTheme();

  const nextProject = () => {
    if (page < projects.length - 1) {
      setPage(page + 1);
    } else {
      setPage(0);
    }
  };

  const prevProject = () => {
    if (page <= 0) {
      setPage(projects.length - 1);
    } else {
      setPage(page - 1);
    }
  };

  return (
    <div
      className={`${theme === 'light' ? "shadow-blue bg-gray" : "shadow-white2 bg-deepBlue"} flex mx-auto mb-32 rounded-[12px]`}
      id="carousel"
    >
      <picture className="relative aspect-[16/9]">
        <Image
          src={projects[page].img}
          alt={projects[page].name}
          className="object-cover"
          width={543}
          height={350}
        />
        <span
          id="arrows-container"
          className=""
        >
          <FaArrowLeft
            className={`${theme === "light" ? "bg-whiteSmoke shadow-black" : "bg-blueDark shadow-white"}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => prevProject()}
          />
          <FaArrowRight
            className={`${theme === "light" ? "bg-whiteSmoke shadow-black" : "bg-blueDark shadow-white"}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => nextProject()}
          />
        </span>
        <span
          id="circle-group"
          className="mt-5 p-2 rounded-full w-max flex space-x-4"
        >
          {projects.map((project, index) => {
            const isActive = index === page;
            return (
              <button
                type="button"
                key={index}
                onClick={() => setPage(index)}
                className={`w-3 h-3 backdrop-blur-sm rounded-full border-2 border-redTomato  transition-all duration-100 ${
                  isActive
                    ? "bg-redTomato scale-125"
                    : "hover:bg-golden"
                }`}
              ></button>
            );
          })}
        </span>
      </picture>
      <div
        className={`${theme === 'light' ? "text-black" : "text-whiteSmoke"} p-6 flex flex-col text-center`}
        id="project-description"
      >
        <h3 className="text-center mb-4 font-spartan text-sm font-semibold">
          {projects[page].name}
        </h3>
        <p className="text-left mb-4 font-spartan h-[90%]">
          {projects[page].description}
        </p>
        <Link
          href={"#"}
          className="w-[150px] text-sm rounded-[6px] p-3 text-whiteSmoke font-bold font-alef self-center bg-redTomato shadow-tomato hover:bg-redTomatoHover hover:shadow-tomatoHover"
        >
          Visitar
        </Link>
      </div>
    </div>
  );
}
