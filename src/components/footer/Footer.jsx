import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-white px-4 py-15'>
      <div className=" w-full  border p-6  rounded-4xl border-gray-300   flex flex-col items-center justify-center">
        <div className="relative max-w-5xl mt-8 w-full text-center">
    
            {/* Top small text */}
            <p className="text-purple-500 text-sm mb-6">
              Open the door to forging your brand&apos;s story
            </p>
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl font-medium leading-snug text-black">
              Embark on a Transformative Journey <br />
              Shaping{" "}
              <span className="relative inline-block px-4 py-1 rounded-full bg-yellow-400 text-white">
                Your Brand&apos;s Destiny
              </span>{" "}
              Through Our <br />
              Dedicated Partnership
            </h1>
    
            {/* Description */}
            <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-sm md:text-base">
              Join us on a transformative journey to shape your brand&apos;s destiny
              through our dedicated partnership, crafting a narrative that resonates
            </p>
    
            {/* Badge */}
            <div className="absolute right-[4%] top-53 -translate-y-1/2 hidden md:block">
              <div className="relative h-28 w-28">
      
                {/* Purple Circle */}
                <div className="absolute inset-0 rounded-full bg-purple-600 flex items-center justify-center">
                  
                  {/* Yellow Center */}
                  <div className="h-14 w-14 rounded-full bg-yellow-400 flex items-center justify-center">
                    <i className="ri-star-fill text-purple-700 text-2xl"></i>
                  </div>
                </div>
          
                {/* Circular Text */}
                <svg
                  className="absolute inset-0"
                  viewBox="0 0 100 100"
                >
                  <defs>
                    <path
                      id="circlePath"
                      d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
                    />
                  </defs>
                  <text fill="white" fontSize="9" fontWeight="500" letterSpacing="2">
                    <textPath href="#circlePath" startOffset="0%">
                      LET’S GET STARTED • LET’S GET STARTED •
                    </textPath>
                  </text>
                </svg>
          
              </div>
            </div>
    
            {/* Decorative star */}
            <span className="absolute -left-1 top-6 text-yellow-400 text-6xl">
              ✨
            </span>
    
            {/* line bottom */}
           
        </div>
         <div className="w-full h-0.5 mt-15 bg-gray-300"></div>
        
        <div className="w-full mt-4 flex items-center justify-between text-sm text-gray-400">
  
          {/* Left */}
          <p>Via della Creatività, 23, 20121 Milano</p>
  
          {/* Center Icons */}
          <div className="flex items-center gap-4 text-lg text-gray-500">
            <i className="ri-twitter-x-line cursor-pointer hover:text-black transition"></i>
            <span>|</span>
            <i className="ri-instagram-line cursor-pointer hover:text-black transition"></i>
            <span>|</span>
            <i className="ri-linkedin-fill cursor-pointer hover:text-black transition"></i>
          </div>
  
          {/* Right */}
          <div className="flex items-center gap-4">
            <p className="cursor-pointer hover:text-black transition">
              Privacy &amp; Cookie Policy
            </p>
            <p>Astratto © 2023</p>
          </div>
  
        </div>
  
  
      </div>
      
    </div>
  )
}

export default Footer
