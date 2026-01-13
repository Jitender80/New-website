import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import log from '../../assets/log.png'
import HeroUp from './HeroUp'



const Section1 = () => {
  const subtitleRef = useRef(null)
  const titleRef = useRef(null)
  const imageRef = useRef(null)
  const buttonsRef = useRef(null)
    const linesRef = useRef(null)
    const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtitle fade in
      gsap.from(subtitleRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out'
      })

      // Title words stagger
      gsap.from(titleRef.current.children, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power3.out'
      })

      // Image scale and rotate in
      gsap.from(imageRef.current, {
        scale: 0.5,
        rotation: -20,
        opacity: 0,
        duration: 1.2,
        delay: 0.8,
        ease: 'elastic.out(1, 0.75)'
      })

      // Buttons pop in
      gsap.from(buttonsRef.current.children, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        delay: 1.2,
        ease: 'back.out(1.7)'
      })
      gsap.from(linesRef.current.children, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.8,
          ease: 'power3.out'
        })

        gsap.from(lineRef.current.children, {
          x: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.8,
          ease: 'power3.out'
        })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white">
  <div className="h-full w-full px-4 md:px-16 py-10 relative flex flex-col">
    <HeroUp />

    <div className=" absolute top-0 left-[25%] z-50 mt-8 md:mt-4">
      <h4 ref={subtitleRef} className='text-gray-500 text-lg mb-4 text-center'>Igniting the Spark of Inspiration</h4>
      <h1 ref={titleRef} className="text-5xl md:text-[80px] lg:text-[100px] text-center font-medium leading-tight text-black">
        <span>Unleash Your <br /></span>
        <span>Brand{" "}
        <img
          className="inline-block h-12 md:h-20 lg:h-24 rounded-full w-fit object-cover mx-2"
          src={log}
          alt=""
        />
        with Our <br /></span>
        <span className="font-bold px-4 py-0 rounded-xl bg-amber-200 inline-block transform -rotate-2">Magico</span> <span>Design</span>
      </h1>
    </div>

    <div className=" absolute left-[50%] bottom-[-90%]  rotate-12">
      <svg
      ref={lineRef}
      viewBox="0 0 360 120"
      width="360"
      height="120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="
          M10 65
          C 60 40, 110 40, 150 65
          C 190 90, 230 90, 270 65
          C 300 50, 330 55, 350 65
        "
        stroke="#F5B300"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    </div>

    <div ref={imageRef} className="w-full h-64 md:h-45 md:w-65 md:h-65  md:absolute rounded-b-2xl rounded-t-[50%] md:right-16 bottom-[-90%] overflow-hidden rotate-0 md:rotate-10 mt-10 md:mt-0 mx-auto md:mx-0 relative">
      <div className="absolute top-4 right-4 text-white z-20">
        <i className="ri-sparkling-fill text-2xl absolute -top-2 -right-2 text-yellow-300"></i>
      </div>

      <img className='h-full w-full object-cover'
      src="https://i.pinimg.com/1200x/e3/98/03/e398030d0010c4d2de89aca6d42901ef.jpg" alt="" />
    </div>


    <div className="  absolute bottom-[-35%]  -rotate-15 ">
      <svg
      ref={linesRef}
      viewBox="0 0 320 120"
      width="250"
      height="120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="
          M10 80
          C 40 40, 70 40, 100 80
          C 130 120, 160 20, 200 70
          C 230 100, 260 50, 310 70
        "
        stroke="#FF6A00"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    </div>

    <div ref={buttonsRef} className="md:absolute left-10 bottom-[-90%] gap-2 flex items-center transform -rotate-6 mt-10 md:mt-0 justify-center md:justify-start">
      <button className='border-2 border-amber-600 px-8 py-2.5 rounded-full text-black font-semibold hover:bg-amber-50 transition-colors bg-white'>Create Magic</button>
      <span className='w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-2xl text-white  '>
        <i className="ri-shining-fill"></i>
      </span>
    </div>


  </div>
</div>

  )
}

export default Section1
