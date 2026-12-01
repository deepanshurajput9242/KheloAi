import React from 'react'
import Navbar from '../components/layout/Navbar'
import Hero from '../components/home/Hero'
import AiTools from '../components/home/AiTools'
import Testimonial from '../components/home/Testimonial'
import Plan from '../components/home/Plan'
import Footer from '../components/home/Footer'

const Home = () => {
  return (
    <>
     <Navbar />
     <Hero />
     <AiTools />
     <Testimonial />
     <Plan />
     <Footer />
    </>
  )
}

export default Home