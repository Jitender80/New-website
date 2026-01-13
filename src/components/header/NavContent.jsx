import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import log from '../../assets/log.png'

const NavContent = () => {
  const navRef = useRef(null)
  const menuItemsRef = useRef([])
  const logoRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar slide down and fade in
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })

      // Stagger menu items
      gsap.from(menuItemsRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.3,
        ease: 'power2.out'
      })

      // Logo scale in
      gsap.from(logoRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: 'back.out(1.7)'
      })

      // CTA button pop in
      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
          ease: 'back.out(1.7)'
        })
      }
    }, navRef)

    return () => ctx.revert()
  }, [])

  return (
   <div ref={navRef} className="h-full border-b border-gray-200 px-4 md:px-16 w-full flex justify-between items-center bg-white">
        <div className="hidden md:flex gap-2 font-medium">
           <span ref={el => menuItemsRef.current[0] = el}>Services</span>
           <span ref={el => menuItemsRef.current[1] = el}> Work</span>
           <span ref={el => menuItemsRef.current[2] = el}>About</span>
        </div>
        <div ref={logoRef} className="flex items-center gap-2">
           <img className='w-10 h-10 md:w-15 md:h-15 object-cover' src={log} alt="" />
           <h3 className='font-semibold text-shadow-md text-lg md:text-xl'>  Astratto</h3>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <span ref={el => menuItemsRef.current[3] = el} className='font-medium' >Careers</span>
          <button ref={ctaRef} className=' px-6 py-1 border-2 border-orange-400 rounded-full flex gap-2 items-center font-semibold
          '>Contact Us <span className='text-2xl'><i className="ri-arrow-right-up-line"></i></span></button>
        </div>
        <div className="md:hidden">
            <i className="ri-menu-line text-2xl"></i>
        </div>
   
    </div>
  )
}

export default NavContent
