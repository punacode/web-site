import React from 'react'
import './projects.css'
import Carousel from '../Carousel/Carousel'

import projects from '@/constants/projects'
import SectionDivider from '../SectionDivider/SectionDivider'

export default function Projects() {
  return (
    <section id='projects-section' className='mt-40'>
        <SectionDivider firstWord='NUESTRO' secondWord='TRABAJO' />
        <article className='mt-6' id="carousel-container">
            <Carousel projects={projects}/>
        </article>
    </section>
  )
}
