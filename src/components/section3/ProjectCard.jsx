import React, { useContext, useEffect, useRef } from 'react'
import { ContextData } from '../../ContextData/ContextServiceData'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ProjectCard = () => {
  const { projects } = useContext(ContextData)
  const cardsRef = useRef([])

  useEffect(() => {
    if (!projects || projects.length === 0) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            x: 100,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            },
            delay: index * 0.2
          })
        }
      })
    })

    return () => ctx.revert()
  }, [projects])

  if (!projects) {
    return null
  }

  return (
    <>
      {projects.map((project, index) => (
        <div key={project.id} ref={el => cardsRef.current[index] = el} className="w-[344px] h-[430px] rounded-3xl border-2 border-gray-300 p-4 shrink-0 hover:bg-gray-50 transition-colors">
          <div className={`w-full h-60 rounded-3xl relative overflow-hidden ${project.imgClass || ''}`}>
            <iframe 
              src={project.videoLink} 
              className="w-full h-full object-cover absolute top-0 left-0 z-0" 
              title={project.projectName}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
            <div className="relative z-10 pointer-events-none w-full h-full">
              <span className='h-12 w-12 rounded-full border flex items-center justify-center text-3xl absolute right-4 top-5 bg-white/50 backdrop-blur-sm pointer-events-auto'><i className="ri-arrow-right-up-line"></i></span>
              <button className='px-6 py-1 border rounded-full absolute bottom-3 left-3 font-medium bg-white/50 backdrop-blur-sm pointer-events-auto'>{project.buttonName}</button>
            </div>
          </div>
          <div className="mt-6 h-40  ">
            <h1 className='text-2xl font-medium'>{project.projectName}</h1>
            <p className='text-sm  opacity-75 mt-4'>{project.description}</p>
          </div>
        </div>
      ))}
    </>
  )
}

export default ProjectCard
