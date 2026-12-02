import React from 'react'
import { FaFacebook, FaLinkedin, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

import './footer.css'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className='bg-golden w-full flex p-4'>
        <p className='font-spartan text-sm text-whiteSmoke'>© Copyright - Todos los derechos reservados</p>
        <span className='flex gap-x-4'>
            <Link target='_blank' href='https://www.instagram.com/punacode.ar/'><FaInstagram className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/></Link>
            <Link target='_blank' href='https://www.linkedin.com/company/punacode-ar/home/'><FaLinkedin className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/></Link>
        </span>
    </footer>
  )
}
