"use client";
import Image from "next/image";
import { useTheme } from "@/contexts/themeContext";

import "./homeImg.css";
import SloganHome from "../SloganHome/SloganHome";

export default function HomeImg() {
  const { theme } = useTheme();

  return (
    <section className="relative">
          <picture
            id="homeImg-container"
            className={`aspect-[16/9] relative z-0 transition-opacity duration-100 `}
          >
            <Image
              src={
                theme === "light"
                  ? "/images/home-img-light.png"
                  : "/images/home-img-dark.png"
              }
              alt="Puna Code"
              width={3000}
              height={450}
              className="mt-14 object-cover"
            />
          </picture>
          <SloganHome />
    </section>
  );
}
