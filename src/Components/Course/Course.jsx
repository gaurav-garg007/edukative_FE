import React from 'react'
import './Course.css'
import { Link } from 'react-router'

const Course = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-image-container">
        <img src={course.thumbnail} alt={course.title} className="course-img" />
      </div>
      <div className="course-content">
        <h3 className="course-name">{course.title}</h3>
        <p className="course-standard">{course.instructor}</p>
        <div className="course-price">Rs. {course.price}</div>
        <Link id='button-top' className="course-btn" to={`/course/${course._id}`}>Enroll Now</Link>
      </div>
    </div>
  )
}

export default Course