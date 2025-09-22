"use client";
import React from "react";
import Image from "next/image";

import "./cta.css";
import { useTheme } from "@/contexts/themeContext";

export default function CTA() {
  const { theme } = useTheme();

  return (
    <span
      id="cta-container"
      className={`border-2 flex flex-col my-16 font-alef font-bold ${
        theme === "light"
          ? "text-black border-black bg-whiteSmoke"
          : "text-whiteSmoke border-whiteSmoke bg-blueDark"
      }
        transition-all duration-150
      `}
    >
      <h4 className="text-center">
        Presupuestos a medida, comunicación directa con nuestro equipo en cada
        etapa y soporte post-proyecto para que nunca quedes solo.
      </h4>
      <div className="flex">
        <p>Teléfono: +99 999 999999</p>
        <Image src={theme === 'light' ? "/puna-icon.ico" : "/puna-icon-dark.ico"} alt="Puna Code" width={40} height={40} />
        <p>Correo: correo@correo.com</p>
      </div>
    </span>
  );
}
