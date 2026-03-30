import Banner from '@/components/home/banner'
import Navbar from '@/components/navbar-menu-demo'
import NavbarDemo from '@/common/navbar'
import React from 'react'
import About from '@/components/home/about'
import Collection from '@/components/home/collection'
import Roadmap from '@/components/home/roadmap'
import Footer from '@/common/footer'

const Home = () => {
    // Background: #0A0A12
    // Primary: #7F5AF0 (soft purple glow)
    // Secondary: #2CB67D (alien green)
    // Accent: #FFD166 (energy highlight)
    // Text: #FFFFFE

  return (
    <div className=''>
        <NavbarDemo />
        <Banner />
        <About />
        <Collection />
        <Roadmap />
        <Footer />
    </div>
  )
}

export default Home