import type ServiceCard from '@/types/services.types'
import Image from 'next/image'
import React from 'react'
import './serviceCard.css'
type ServiceCardParams = {
  service: ServiceCard
}

export default function ServiceCard({service} : ServiceCardParams) {

  return (
    <article id='service-card'>
        <Image src={service.img} alt={service.name} width={80} height={80}/>
        <h2 className='font-spartan text-center'>{service.name}</h2>
        <p>
            {service.description}
        </p>
        <ul>
            {service.labels.map((label, index) => <li key={index}><span id="marker">•</span>{label}</li>)}
        </ul>
    </article>
  )
}
