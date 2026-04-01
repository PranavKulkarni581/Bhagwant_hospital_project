import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Doctors from './components/Doctors'
import Services from './components/Services'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Appointments from './components/Appointments'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Doctors />
      <Services />
      <Features />
      <Testimonials />
      <Appointments />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
