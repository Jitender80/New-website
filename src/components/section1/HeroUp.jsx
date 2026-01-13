import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Planet from '../../assets/Planet.jpeg'

const HeroUp = () => {
  const planetRef = useRef(null)
  const starsRef = useRef(null)
  const buttonsRef = useRef(null)
  const linesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stars pop in
      if (starsRef.current) {
        gsap.from(starsRef.current.children, {
          scale: 0,
          rotation: -180,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          delay: 0.2,
          ease: 'back.out(1.7)'
        })
      }

      // Planet image scale and rotate in
      if (planetRef.current) {
        gsap.from(planetRef.current, {
          scale: 0.3,
          rotation: 45,
          opacity: 0,
          duration: 1.4,
          delay: 0.4,
          ease: 'elastic.out(1, 0.6)'
        })
      }

      // Address buttons slide in
      if (buttonsRef.current) {
        gsap.from(buttonsRef.current.children, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.8,
          ease: 'power3.out'
        })
         if (linesRef.current) {
        gsap.from(linesRef.current.children, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.8,
          ease: 'power3.out'
        })
      }
     
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-start gap-8 md:gap-0 w-full relative z-20">
             <div className="relative w-full md:w-auto flex justify-center md:block">
              <div ref={starsRef} className="absolute -top-6 left-1/2 -translate-x-1/2 md:left-auto md:-left-6 md:translate-x-0 z-10 flex gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-yellow-400 rotate-12">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                </svg>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400 -mt-2">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                </svg>
              </div>
                <div ref={planetRef} className="box h-65 w-65 rounded-t-2xl  rounded-b-[50%] overflow-hidden -rotate-8 md:-rotate-8 mx-auto md:mx-0 shadow-xl">
                    <img
                    src={Planet}
                    alt="Planet"
                    className="h-full w-full object-cover"
                    />
                </div>

            </div>
    
            <div ref={buttonsRef} className=" w-full md:w-auto text-white flex flex-row md:flex-col gap-2 items-center md:items-end justify-center md:justify-end ">
              <button className='px-6 py-2 md:px-6 rounded-full bg-[#8C00FF] border-none text-sm md:text-base whitespace-nowrap'>Via della Creativita, 23</button>
              <button className='px-6 py-2 md:px-6 rounded-full bg-[#8C00FF] border-none text-sm md:text-base'>20121 Milano</button>
            </div>
    
    </div>
  )
}

export default HeroUp
