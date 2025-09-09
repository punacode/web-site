/** @type {import('tailwindcss').Config} */

import textShadow from 'tailwindcss-textshadow'

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        alef: ['Alef', "sans-serif"],
        spartan: ['League Spartan', "sans-serif"]
      },
      boxShadow: {
        tomato: "6px 6px 12px 0 rgba(168,24,24,0.4)",
        golden: "6px 6px 12px 0 rgba(138, 108, 45, 0.4)"
      },
      textShadow: {
        title: "2px 2px 2px rgba(32, 33, 36, 1)",
        titleBlack: "2px 2px 2px rgba(0, 0, 0, 0.5)"
      },
      colors: {
        whiteSmoke: "#f9f9f6",
        blueDark: "#1C1F24",
        darkGray: "#202124",
        golden: "#D2A345",
        redTomato: "#FF3132"
      },
      fontSize: {
        xs: "14px",
        base: "16px",
        sm: "20px",
        md: "24px",
        lg: "26px",
        xl: "30px",
        "2xl": "32px"
      },
    },
  },
  plugins: [ textShadow ],
}