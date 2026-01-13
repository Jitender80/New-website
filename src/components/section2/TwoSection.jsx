import React from 'react'
import ServiceCard from './ServiceCard'
import Abouth from './Abouth'

const TwoSection = () => {
  return (
    <div className=' w-full  overflow-x-hidden px-3 py-4'>
      <div className="h-full w-full border-2 border-gray-300  rounded-4xl px-18 pb-20 ">

        <div className="upper  w-full flex items-center justify-between p-10">
          <h1 className='text-4xl font-medium '>Our Services</h1>
          <p className='text-sm opacity-75'>Discover a wide range of opportunities through <br /> a comprehensive range of qualified services</p>

        </div>

          {/* Cards section */}
          <div className="cards1 w-full flex gap-2  overflow-x-auto">
            <ServiceCard/>
            
          </div>
        

        {/* abouth */}
        <Abouth/>
        


      </div>
      
    </div>
  )
}

export default TwoSection
