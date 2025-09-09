"use client";
import { Switch } from "@mui/material";
import React, { useEffect, useState } from "react";
export default function Header() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const label = { inputProps: { "aria-label": "Switch demo" } };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header className={`fixed w-full ${darkMode ? "bg-blueDark" : "bg-whiteSmoke"} transition-colors duration-300`}>
      <nav className="flex w-full py-4 px-10 items-center justify-between">
        <h1>PUNA CODE</h1>
        <span className="flex gap-x-2">
          <svg
            width="30px"
            height="30px"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <path
                className="transition-colors duration-300"
                d="M7 3V0H9V3H7Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M9 13V16H7V13H9Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M0 9H3V7H0V9Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M16 7H13V9H16V7Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M3.75735 5.17157L1.63603 3.05025L3.05025 1.63603L5.17157 3.75735L3.75735 5.17157Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M12.2426 10.8284L14.364 12.9497L12.9497 14.364L10.8284 12.2426L12.2426 10.8284Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M3.05025 14.364L5.17157 12.2426L3.75735 10.8284L1.63603 12.9498L3.05025 14.364Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
              <path
                className="transition-colors duration-300"
                d="M12.9497 1.63604L10.8284 3.75736L12.2426 5.17158L14.364 3.05026L12.9497 1.63604Z"
                fill={darkMode ? "#1C1F24" : "#D2A345"}
              ></path>{" "}
            </g>
          </svg>
          <Switch
            {...label}
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            sx={{
              width: 60,
              height: 31,
              padding: 0,
              "& .MuiSwitch-switchBase": {
                padding: 0,
                "&.Mui-checked": {
                  transform: "translateX(29px)",
                },
              },
              "& .MuiSwitch-thumb": {
                width: 25,
                height: 25,
                paddingY: 1,
                marginY: 0.3,
                marginLeft: 0.4,
                backgroundColor: darkMode ? "#233DFF" : "#D2A345",
              },
              "& .MuiSwitch-track": {
                border: 2,
                borderColor: darkMode ? "#ffffff" : "#000000",
                borderRadius: 20,
                height: 30,
                backgroundColor: darkMode ? "#1C1F24" : "#ffffff",
                opacity: 1,
              },
            }}
          />
          <svg
            width="30px"
            height="30px"
            viewBox="0 0 24.00 24.00"
            fill={darkMode ? "#1C1F24" : "#F9F9F6"}
            xmlns="http://www.w3.org/2000/svg"
            stroke={darkMode ? "#ffffff" : "#f9f9f6"}
            className="transition-colors duration-300"
            strokeWidth="0.552"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <path
                d="M12 22C17.5228 22 22 17.5228 22 12C22 11.5373 21.3065 11.4608 21.0672 11.8568C19.9289 13.7406 17.8615 15 15.5 15C11.9101 15 9 12.0899 9 8.5C9 6.13845 10.2594 4.07105 12.1432 2.93276C12.5392 2.69347 12.4627 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                fill="#"
              ></path>{" "}
            </g>
          </svg>
        </span>
      </nav>
    </header>
  );
}
