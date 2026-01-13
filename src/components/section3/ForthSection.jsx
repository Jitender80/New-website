import React from 'react'
import ProjectCard from './ProjectCard'

const ForthSection = () => {
   return (
    <div className=' w-screen  overflow-x-hidden'>
      <div className="w-full px-16 flex flex-col items-center justify-center ">
        
         {/* upper text */}
        <div className="w-full flex  justify-between items-center m-8 mt-15">
          <h1 className='font-medium text-2xl'>Recent Projects</h1>
          <p className='text-sm opacity-75'>Step into the world of our most recent projects, a showcase <br />of our unwavering commitment to progressive design</p>
        </div>

        {/* project cards */}
        <div className="cards1 w-full flex mt-8 gap-2 overflow-x-auto">
           
          <ProjectCard/>

        </div>
       



      </div>
    </div>
  )
}

export default ForthSection
