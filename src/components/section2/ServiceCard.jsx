// ...existing code...
import React, { useContext, useEffect, useRef } from 'react'
import { ContextData } from '../../ContextData/ContextServiceData'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ServiceCard = () => {
  const { services } = useContext(ContextData)
  const cardsRef = useRef([])

  useEffect(() => {
    if (!services || services.length === 0) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            },
            delay: index * 0.15
          })
        }
      })
    })

    return () => ctx.revert()
  }, [services])

  if (!services) {
    return null
  }

  return (
    <>
      {services.map((service, index) => (
        <div key={service.id} ref={el => cardsRef.current[index] = el} className="w-full flex mt-2 mr-2.5">
          <div className="w-80 rounded-2xl  border-2 border-purple-600 shadow hover:shadow-purple-600 transition-all duration-300 px-8 py-4 relative">
            <div className="top h-22 flex items-center justify-between">
              <h1 className="text-2xl w-35 font-normal">{service.serviceName}</h1>
              <span className="h-12 w-12 rounded-full flex items-center justify-center text-2xl border-2 hover:bg-purple-600 transition-all duration-300 active:scale-95">
                <i className="ri-arrow-right-up-line" />
              </span>
            </div>

            <div className="w-full h-0.5 my-3 bg-purple-600" />

            <div className="bottom w-full">
              <p className="text-sm opacity-75">
                Bring your ideas to life through dynamic <br /> visuals and engaging animations.
              </p>
              <div className="w-full h-36 my-3 bg-amber-300 rounded-3xl overflow-hidden">
                <iframe 
                  src={(service.videoLink)}
                  className="w-full h-full object-cover"
                  title={service.serviceName}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>

                  
              </div>
            </div>
          </div>
          {/* second */}
        </div>
      ))}
    </>
  )
}

export default ServiceCard
// ...existing code...