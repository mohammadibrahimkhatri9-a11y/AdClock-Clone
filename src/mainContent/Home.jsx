import React from 'react'
import HeroSection from './HeroSection'
import AboutUs from './AboutUs'
import "./Home.css";
import OurServices from './OurServicesSection';
import Testimonials from './Testimonials';
function Home() {
  return (
    <div>
        <HeroSection />
        <AboutUs />
        <OurServices />
        <Testimonials />
    </div>
  )
}

export default Home