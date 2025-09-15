"use client"
import { useTheme } from '@/contexts/themeContext'
import React from 'react'
import Link from 'next/link';

import './sloganHome.css'

export default function SloganHome() {

  const {theme} = useTheme();

  return (
    <span id='slogan' className='absolute'>
        <h2 className={`font-alef font-bold ${theme === "light" ? "" : "text-whiteSmoke"}`}>Donde tus ideas toman altura</h2>
        <div id='btn-container' className='flex'>
            <Link href={"#"} className=' shadow-tomato bg-redTomato hover:bg-redTomatoHover hover:shadow-tomatoHover'>Hablemos</Link>
            <button type="button" className='shadow-golden bg-golden hover:bg-goldenHover hover:shadow-goldenHover'>Nuestro trabajo</button>
        </div>
    </span>
  )
}
