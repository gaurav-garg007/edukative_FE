import React from 'react'
import './home.css'
import classroom from '../../assets/class.jpg'

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-header">Unlock Your Potential with Top-Tier <br />Online Courses</h1>
          <p className="hero-description">Personalised learning experiences designed to help you achieve your professional and personal goals. Gain the skills to excel in today's fast-paced world.</p>
          <div className="hero-buttons">
            <button className="cta-button primary">Explore Courses</button>
            <button className="cta-button secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img src={classroom} alt="Students learning online" className="hero-img" />
        </div>
      </div>
    </div>
  )
}

export default Hero