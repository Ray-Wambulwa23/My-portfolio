import './Portfolio.css';
import Navbar from './Navbar.jsx';
import Hero from './Hero.jsx';
import About from './About.jsx';
import Skills from './Skills.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';
import Footer from './Footer.jsx';


function Portfolio() {
    return (
        <>
        
        <div className="portfolio">
            <Navbar name="Ray Tech Solutions"/>
            <Hero name="Geofrey Wambulwa Khisa"/>
            <About/>
            <Skills/>
            <Projects/>
            <Contact/>
            <Footer/>
        </div>
         </>
    );
        
        
       

}

export default Portfolio;