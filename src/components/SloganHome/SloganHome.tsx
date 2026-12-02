"use client"
import { useTheme } from '@/contexts/themeContext'
import Link from 'next/link';

import './sloganHome.css'

export default function SloganHome() {

  const {theme} = useTheme()
  const handleScroll = () => {
    document.getElementById("projects-section")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    })
  }

  return (
    <span id='slogan' className='absolute'>
        <h2 style={{animationDelay: "0.2s", opacity: 0}} className={`font-alef font-bold animate-fadeSlide ${theme === "light" ? "" : "text-whiteSmoke"}`}>Donde tus ideas toman altura</h2>
        <div id='btn-container' className='flex'>
            <Link style={{animationDelay: "0.5s", opacity: 0}} target='_blank' href={"https://www.instagram.com/punacode.ar/"} className='animate-slideSideRight shadow-tomato bg-redTomato hover:bg-redTomatoHover hover:shadow-tomatoHover'>Hablemos</Link>
            <button onClick={handleScroll} style={{animationDelay: "0.8s", opacity: 0}} type="button" className='animate-slideSideLeft shadow-golden bg-golden hover:bg-goldenHover hover:shadow-goldenHover'>Nuestro trabajo</button>
        </div>
    </span>
  )
}
