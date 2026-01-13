import { createContext } from "react";

// Import local videos
import video1 from '../assets/videos/From KlickPin CF 3D Website Illustration Crafted Using Spline _ Web design software Minimal web design Website header design.mp4'
import video2 from '../assets/videos/From KlickPin CF Brandon Groce _ UI UX Web Design Inspiration on Instagram 💬 Comment SHOWCASE to get featured on our page and share your work with our 600K+ creative commun… [Video] [Video] _ Web design Branding d.mp4'
import video3 from '../assets/videos/From KlickPin CF Pin by Ramikio on WEB-DRAW [Video] _ Minimal web design Interactive web design Web design.mp4'
import video4 from '../assets/videos/From KlickPin CF Pin on framer template moodboard.mp4'
import video5 from '../assets/videos/From KlickPin CF SEGESTA - WEB UI Design [Video] _ Portfolio web design Web layout design Interactive web design.mp4'
import video6 from '../assets/videos/From KlickPin CF Smart City UI + 3D concept _ Web design software Web design Interactive web design.mp4'
import video7 from '../assets/videos/From KlickPin CF Stunning Web Design [Video] _ Unique website design Interactive web design Web design.mp4'
import video8 from '../assets/videos/From KlickPin CF Website Design [Video] _ Minimal web design Interactive web design Web design.mp4'

export const ContextData = createContext()

const ContextServiceData = ( props) => {
    const services = [
      {
        id:1,
        serviceName: "3D Design",
        videoLink: video1
      },
      { 
        id:2,
        serviceName: "UI/UX Design",
        videoLink: video2
      },
      {
        id:3,
        serviceName: "Web Development",
        videoLink: video3
      },
      {
        id:4,
        serviceName: "Framer Design",
        videoLink: video4
      },
      {
        id:5,
        serviceName: "Portfolio Design",
        videoLink: video5
      },
      {
        id:6,
        serviceName: "3D Concept Art",
        videoLink: video6
      },
      {
        id:7,
        serviceName: "Brand Identity",
        videoLink: video7
      },
      {
        id:8,
        serviceName: "Interactive Design",
        videoLink: video8
      }
    ];

    const projects = [
      {
        id: 1,
        projectName: "3D Website Showcase",
        description: "Immersive 3D website illustration crafted with Spline for modern digital experiences.",
        buttonName: "3D Design",
        videoLink: video1
      },
      {
        id: 2,
        projectName: "UI UX Inspiration",
        description: "Creative UI/UX design concepts featuring innovative layouts and user interactions.",
        buttonName: "UI/UX",
        videoLink: video2
      },
      {
        id: 3,
        projectName: "Interactive Portfolio",
        description: "Minimal yet powerful web design with smooth interactions and modern aesthetics.",
        buttonName: "Web Design",
        videoLink: video3
      },
      {
        id: 4,
        projectName: "Framer Template",
        description: "Professional Framer templates with stunning animations and responsive layouts.",
        buttonName: "Framer",
        videoLink: video4
      },
      {
        id: 5,
        projectName: "SEGESTA Web UI",
        description: "Elegant portfolio web design with sophisticated layout and interactive elements.",
        buttonName: "Portfolio",
        videoLink: video5
      },
      {
        id: 6,
        projectName: "Smart City Concept",
        description: "Futuristic smart city UI with 3D concepts and cutting-edge web design software.",
        buttonName: "3D Concept",
        videoLink: video6
      },
      {
        id: 7,
        projectName: "Stunning Experience",
        description: "Unique website design combining bold visuals with seamless user experience.",
        buttonName: "Web Design",
        videoLink: video7
      },
      {
        id: 8,
        projectName: "Minimal Elegance",
        description: "Clean and minimal web design emphasizing typography and interactive elements.",
        buttonName: "Interactive",
        videoLink: video8
      }
    ];


  return (
    <>
    <div>
      <ContextData.Provider value={{ services, projects }} >

        {props.children}

      </ContextData.Provider>
    </div>
    
    </>
  );

}

export default ContextServiceData
