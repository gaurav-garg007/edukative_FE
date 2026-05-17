import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="page about-page">
      <div className="page-hero about-hero">
        <div className="page-hero-content">
          <p className="eyebrow">About Us</p>
          <h1>Empowering learners through smart online education</h1>
          <p>EduKative delivers high-quality courses, expert mentors, and a student-friendly platform designed to make learning accessible, engaging, and career-focused.</p>
        </div>
      </div>

      <div className="about-section container">
        <div className="about-grid">
          <div className="about-text">
            <h2>Our mission</h2>
            <p>We believe education is the most powerful way to transform lives. Our mission is to bridge the skills gap by providing flexible, industry-driven courses that help learners build real-world careers.</p>
            <p>From beginner-friendly lessons to advanced expert training, every course is designed to help learners progress with confidence and achieve measurable results.</p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <h3>120+</h3>
              <p>Expert instructors</p>
            </div>
            <div className="stat-card">
              <h3>10k+</h3>
              <p>Active learners</p>
            </div>
            <div className="stat-card">
              <h3>95%</h3>
              <p>Course completion rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About