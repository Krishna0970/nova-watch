import React from 'react'
import './About.css'
import watch from '../images/Gemini_Generated_Image_4b9332671a35ade9.png'

const About = () => {
  return (
    <section className="about">
      <div className="about-image">
        <img src={watch} alt="NOVA smartwatch" />
      </div>

      <div className="about-content">
        <h2>About NOVA WATCH</h2>

        <p>
          NOVA WATCH combines modern technology with elegant design.
          Track your health, stay connected, and experience a smarter
          lifestyle with a watch designed for your everyday needs.
        </p>

        <div className="about-highlights">
          <div>
            <h3>7 Days</h3>
            <p>Battery Life</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Health Tracking</p>
          </div>

          <div>
            <h3>5 ATM</h3>
            <p>Water Resistance</p>
          </div>
        </div>

        <button className="about-button">Explore More →</button>
      </div>
    </section>
  )
}

export default About