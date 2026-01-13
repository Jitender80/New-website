
import 'remixicon/fonts/remixicon.css'
import Navbar from './components/header/Navbar'
import Section1 from './components/section1/Section1'

import ForthSection from './components/section3/ForthSection'
import Footer from './components/footer/Footer'
import TwoSection from './components/section2/TwoSection'



const App = () => {
  return (
    <div className='  overflow-x-hidden '>
      <Navbar/>
      <Section1/>
      <TwoSection/>
      <ForthSection/>
       <Footer/>
      

    </div>
  )
}

export default App
