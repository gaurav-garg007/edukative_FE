import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields.')
      return
    }
    setStatus('Thank you! Your message has been sent.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="page contact-page">
      <div className="page-hero contact-hero">
        <div className="page-hero-content">
          <p className="eyebrow">Contact Us</p>
          <h1>We’re here to help you with your learning journey</h1>
          <p>Ask questions, get support, or tell us how we can improve your EduKative experience.</p>
        </div>
      </div>

      <div className="contact-section container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Get in touch</h2>
            <p>Need support or want to partner with EduKative? Send us a message and our team will respond within one business day.</p>
            <div className="info-card">
              <h3>Email</h3>
              <p>support@edukative.com</p>
            </div>
            <div className="info-card">
              <h3>Phone</h3>
              <p>+1 (800) 123-4567</p>
            </div>
            <div className="info-card">
              <h3>Office</h3>
              <p>123 Learning Avenue, Suite 400, Tech City</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Your email" />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message" rows="6" />
            </div>
            {status && <p className="form-status">{status}</p>}
            <button type="submit" className="contact-button">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact