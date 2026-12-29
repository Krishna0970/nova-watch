import React from 'react'
import './Hero.css'
import watch from '../images/Gemini_Generated_Image_4b9332671a35ade9.png'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>NOVA WATCH</h1>
        <h2>Smarter. Healthier. More Connected.</h2>
        <p>Experience the future of smart technology.</p>

        <div className="hero-buttons">
          <button type="button" className="primary-button">Buy Now <span aria-hidden="true">→</span></button>
          <button type="button" className="secondary-button"><span aria-hidden="true">▶</span> Learn More</button>
        </div>
      </div>

      <div className="hero-image">
        <img src={watch} alt="Nova Smartwatch" />
      </div>
    </section>
  )
}

export default Hero