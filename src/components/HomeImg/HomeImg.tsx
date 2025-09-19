"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "@/contexts/themeContext";
import gsap from "gsap";

import "./homeImg.css";
import SloganHome from "../SloganHome/SloganHome";

export default function HomeImg() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(true);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setVisible(false);
    const timeout = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, [theme]);

  return (
    <section>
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
              ref={imageRef}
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
