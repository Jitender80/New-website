import React from 'react'

const Abouth = () => {
  return (
    <>
    <div className="w-full mt-40  relative flex flex-col items-center justify-center text-center">
      
        {/* Subtitle */}
        <p className="uppercase text-sm tracking-widest text-gray-400 mb-4">
          – About Astratto
        </p>
      
        {/* Main Heading */}
        <div className="">
          
        </div>
        <h1 className="max-w-5xl text-4xl md:text-5xl font-medium leading-snug ">
          
      
          Our{" "}
          <span className="text-gray-300">visionary</span>{" "}
          <span className="text-amber-500">artisans</span>{" "}
          collaborate{" "}
          <span className="text-purple-500">seamlessly</span>{" "}
          to craft{" "}
          <span className="text-yellow-400 inline-block align-middle">
            <i className="ri-star-line"></i>
          </span>{" "}
          inspiring{" "}
          <span className="text-gray-300">experiences</span>, <br />
      
          <span className="text-amber-500">leaving</span>{" "}
          lasting{" "}
          <span className="text-purple-500">imprints</span>{" "}
          on brands <br />
          and spaces.
        </h1>
        <div className=" absolute left-[10%] bottom-[-20%] rotate-8">
          <svg
            viewBox="0 0 420 120"
            width="350"
            height="120"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="
                M10 65
                C 80 40, 140 40, 190 65
                C 230 90, 280 90, 320 65
                C 350 50, 390 55, 410 65
              "
              fill="none"
              stroke="#7A3FF2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      
      </div>
      
    </>
  )
}

export default Abouth
