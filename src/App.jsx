import React from 'react'
import Navbar from './components/header/Navbar'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'
import Section3 from './components/section3/Section3'
import Footer from './components/footer/Footer'
import 'remixicon/fonts/remixicon.css'



const App = () => {
  return (
    <div className='  overflow-x-hidden '>
      <Navbar/>
      <Section1/>
      <Section2/>
      <Section3/>
      <Footer/>
      

    </div>
  )
}

export default App
