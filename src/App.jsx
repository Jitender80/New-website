
import 'remixicon/fonts/remixicon.css'
import Navbar from './components/header/Navbar'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/section2'
import ForthSection from './components/section3/ForthSection'
import Footer from './components/footer/Footer'



const App = () => {
  return (
    <div className='  overflow-x-hidden '>
      <Navbar/>
      <Section1/>
      <Section2/>
      <ForthSection/>
       <Footer/>
      

    </div>
  )
}

export default App
