import React from 'react'
import { FaFacebook, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

import './footer.css'

export default function Footer() {
  return (
    <footer className='bg-golden w-full flex p-4'>
        <p className='font-spartan text-sm text-whiteSmoke'>© Copyright - Todos los derechos reservados</p>
        <span className='flex gap-x-4'>
            <FaFacebook className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
            <FaXTwitter className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
            <FaLinkedin className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
        </span>
    </footer>
  )
}
