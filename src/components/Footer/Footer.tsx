import React from 'react'
import { FaFacebook, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className='bg-golden w-full flex items-center p-4 justify-between'>
        <p className='font-spartan text-sm text-whiteSmoke'>© Copyright - Todos los derechos reservados</p>
        <span className='flex gap-x-4'>
            <FaFacebook className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
            <FaXTwitter className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
            <FaLinkedin className='text-xl text-whiteSmoke hover:text-redTomato hover:cursor-pointer'/>
        </span>
    </footer>
  )
}
