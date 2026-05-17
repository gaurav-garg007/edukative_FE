import React from 'react'
import './home.css'
import { FaUserGraduate, FaClock, FaCertificate, FaLaptop } from 'react-icons/fa'

const features = [
  {
    icon: <FaUserGraduate size={40} />,
    title: 'Expert Instructors',
    description: 'Learn from industry professionals with years of experience in their fields.'
  },
  {
    icon: <FaClock size={40} />,
    title: 'Flexible Learning',
    description: 'Study at your own pace with lifetime access to course materials.'
  },
  {
    icon: <FaCertificate size={40} />,
    title: 'Certified Courses',
    description: 'Earn recognized certificates upon completion of your courses.'
  },
  {
    icon: <FaLaptop size={40} />,
    title: 'Interactive Platform',
    description: 'Engage with interactive content, quizzes, and hands-on projects.'
  }
]

const Info = () => {
  return (
    <div className="info-section">
      <div className="section-container">
        <div className="info-header">
          <h2>Why Choose <span>EduKative</span>?</h2>
          <p>Join thousands of learners who have transformed their careers with our comprehensive online learning platform.</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Info