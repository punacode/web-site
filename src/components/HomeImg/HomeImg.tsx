"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTheme } from '@/contexts/themeContext'

import './homeImg.css'

export default function HomeImg() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(false);
    const timeout = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, [theme]);

  return (
    <picture
      id='homeImg-container'
      className={`aspect-[16/9] relative z-0 transition-opacity duration-100 ${visible ? 'opacity-100' : 'opacity-50'}`}
    >
      <Image
        src={theme === 'light' ? "/images/home-img-light.png" : "/images/home-img-dark.png"}
        alt="Puna Code"
        width={3000}
        height={450}
        className="mt-14 object-cover"
      />
    </picture>
  );
}