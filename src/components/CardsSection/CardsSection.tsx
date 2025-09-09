import React from 'react'

import services from '@/constants/cards'
import ServiceCard from '../ServiceCard/ServiceCard'

export default function CardsSection() {
  return (
    <section className='mt-44'>
        <article className='flex justify-center font-bold text-center text-xl gap-x-2'>
            <h1 className='font-alef text-darkGray text-shadow-titleBlack'>NUESTROS</h1>
            <h1 className='font-alef text-redTomato text-shadow-title'>SERVICIOS</h1>
        </article>
        <article className='w-[95%] mt-14 mx-auto flex justify-center gap-x-4'>
            {services?.map((service, index) => (
            <ServiceCard key={index} service={service}/>
        ))}
        </article>
    </section>
  )
}
