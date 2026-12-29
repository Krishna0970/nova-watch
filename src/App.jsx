import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import About from './components/About.jsx'
import Specifications from './components/Specifications.jsx'
import Reviews from './components/Reviews.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Specifications />
      <Reviews />
      <Footer />
    </div>
  )
}

export default App