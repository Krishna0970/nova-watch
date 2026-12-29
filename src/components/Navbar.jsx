import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
        <h1>Nova Watch</h1>
        <ul>
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
            <li>Reviews</li>
            <li>Contact</li>
        </ul>
        <button>Buy Now</button>
    </nav>
  )
}

export default Navbar