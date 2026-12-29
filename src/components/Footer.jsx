import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <section className="footer">
      <div className="brand-section">
        <h2>NOVA WATCH</h2>
        <p>Live Smart. Stay Connected.</p>
      </div>

      <div className="online-platforms">
        <h3>Follow Us</h3>

        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          Instagram
        </a>

        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          Facebook
        </a>

        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>

      <div className="footer-bottom">
        <p>© 2026 NOVA WATCH. All Rights Reserved.</p>
      </div>
    </section>
  )
}

export default Footer