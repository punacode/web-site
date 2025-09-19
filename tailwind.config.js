/** @type {import('tailwindcss').Config} */

import textShadow from "tailwindcss-textshadow";

module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeSlide: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideSideRight: {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideSideLeft: {
          "0%": { opacity: "0", transform: "translateX(-50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        fadeSlide: "fadeSlide 0.8s ease forwards",
        slideSideRight: "slideSideRight 0.8s ease forwards",
        slideSideLeft: "slideSideLeft 0.8s ease forwards",
      },
      fontFamily: {
        alef: ["var(--font-alef)"],
        spartan: ["var(--font-league-spartan)"],
      },
      boxShadow: {
        tomato: "6px 6px 12px 0 rgba(168,24,24,0.4)",
        tomatoHover: "6px 6px 12px 0 rgba(185, 36, 36, 0.4)",
        golden: "6px 6px 12px 0 rgba(138, 108, 45, 0.4)",
        goldenHover: "6px 6px 12px 0 rgba(255, 170, 0, 0.4)",
        black: "0px 0px 12px 0 rgba(0, 0, 0, 0.4)",
        white: "0px 0px 12px 0 rgba(255, 255, 255, 0.2)",
        blue: "6px 12px 16px 0 rgba(28,31,36,0.5)",
        white2: "6px 12px 16px 0 rgba(255, 255, 255, 0.2)",
        black2: "4px 4px 4px 0 rgba(0, 0, 0, 0.25)",
      },
      textShadow: {
        title: "2px 2px 2px rgba(32, 33, 36, 1)",
        titleBlack: "2px 2px 2px rgba(0, 0, 0, 0.5)",
        golden: "2px 2px 2px rgba(138, 108, 45, 0.4)",
        white: "2px 2px 2px rgba(249, 249, 246, 0.2)",
      },
      colors: {
        whiteSmoke: "#f9f9f6",
        blueDark: "#1C1F24",
        darkGray: "#202124",
        golden: "#D2A345",
        goldenHover: "#C2902C",
        redTomato: "#FF3132",
        redTomatoHover: "#b92424",
        gray: "#D9D9D9",
        deepBlue: "#161719",
      },
      fontSize: {
        xs: "14px",
        base: "16px",
        sm: "20px",
        md: "24px",
        lg: "26px",
        xl: "30px",
        "2xl": "32px",
      },
    },
  },
  plugins: [textShadow],
};
