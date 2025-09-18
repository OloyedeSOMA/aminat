import NavBar from './Components/NavBar'
import HeroSection from './Components/HeroSection'
import {Element } from 'react-scroll'
//import './App.css'
import AboutSection from './Components/AboutSection'
import EducationSection from './Components/EducationSection'
import Footer from './Components/Footer'
import ContactSection from './Components/ContactSection'
import ExperienceSection from './Components/ExperienceSection'
import DigitalSection from './Components/DigitalSection'

function App() {
    return(
      <>
        <NavBar/>
        <div className="p-5 mt-5 p-md-5" style={{backgroundColor:"#1E3A8A", width:"100%"}}>
          <HeroSection/>
        </div>

        <AboutSection/>

        <Element name="education" align="center" style={{backgroundColor:"#F9FAFB", marginBottom:"10px", padding:"25px"}}>
          <h2 className="text-center mb-5 fw-bold" style={{color:"#1F2937"}}>Education & Certifications</h2>
          <EducationSection/>
        </Element>

        

        <div style={{backgroundColor:"#FFFFFF", marginBottom:"10px", padding:"25px"}}>
          {/* <h2 className="text-center mb-5 fw-bold" style={{color:"#1F2937"}}>Education & Certifications</h2> */}
          <ExperienceSection/>
        </div>

        <div style={{backgroundColor:"#F9FAFB", marginBottom:"10px", padding:"5px"}}>
          <h1 style={{fontSize:"30px", fontWeight:"bold", textAlign:"center", paddingTop:"10px", marginBottom:"12px"}} >Digital & Technical Skills</h1>
          <DigitalSection/>
        </div>

        {/* <ContactSection/> */}
       
        <Footer/>
      </>
    )
}

export default App
