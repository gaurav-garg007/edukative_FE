import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import './CourseDetails.css'
import { FaClock, FaLanguage, FaCalendarAlt, FaStar, FaCheck } from 'react-icons/fa'
import { api } from '../../Utils/api'
import { useOrderContextHook } from '../../Context/orderContext'

const CourseDetails = () => {
  const { id } = useParams();
  const { handleAddCart, cartList } = useOrderContextHook();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const getCourseDetails = async () => {
    setLoading(true);
    try {
      const resp = await api.get(`/courses/course/${id}`);
      setDetail(resp?.data?.course ?? null);
    } catch (error) {
      console.error(error);
      setDetail(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      getCourseDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <section className="course-details">
        <div className="container">
          <p>Loading course details...</p>
        </div>
      </section>
    );
  }

  if (!detail) {
    return (
      <section className="course-details">
        <div className="container">
          <p>Course not found.</p>
        </div>
      </section>
    );
  }

  const {
    title,
    description,
    price,
    discount,
    instructor,
    duration,
    category,
    thumbnail,
    rating,
    courses
  } = detail;

  const lessonsCount = Array.isArray(courses) ? courses.length : 0;
  const salePrice = discount ? price - Math.round(price * discount / 100) : price;
  const isItemAdded = cartList[id] ? true : false;

  return (
    <section className="course-details">
      <div className="container-fluid">
        <div className="course-header">
          <div className="course-image-container">
            <img src={thumbnail} alt={title} className="course-main-image" />
          </div>

          <div className="course-info">
            <div className="course-badge">
              <span className="category-badge">{category}</span>
            </div>

            <h1 className="course-title">{title}</h1>

            <div className="course-meta">
              <p className="meta-item"><FaStar /> {rating?.toFixed(1) ?? 'N/A'} rating</p>
              <p className="meta-item"><FaClock /> {duration}</p>
              <p className="meta-item"><FaLanguage /> Instructor: {instructor}</p>
              <p className="meta-item"><FaCalendarAlt /> {lessonsCount} lesson{lessonsCount === 1 ? '' : 's'}</p>
            </div>

            <p className="course-description">{description}</p>

            <div className="course-price-section">
              <div>
                <div className="price">₹{salePrice.toLocaleString()}</div>
                {discount ? (
                  <p className="price-subtitle">
                    <del>₹{price.toLocaleString()}</del> · {discount}% off
                  </p>
                ) : null}
              </div>

              <div className="action-buttons">
                <button className="btn-primary">Enroll Now</button>
                <button
                  onClick={() => handleAddCart(id)}
                  className="btn-secondary"
                  disabled={isItemAdded}
                >
                  {isItemAdded ? <><FaCheck /> Added</> : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <section className="course-curriculum">
          <h2>Course Curriculum</h2>
          <div className="phases-container">
            {Array.isArray(courses) && courses.length > 0 ? (
              courses.map((item) => (
                <div key={item._id} className="phase-card">
                  <div className="phase-title">{item.title}</div>
                  <p>{item.description}</p>
                  <a className="btn-secondary" href={item.videoUrl} target="_blank" rel="noreferrer">
                    Watch lesson
                  </a>
                </div>
              ))
            ) : (
              <p>No curriculum items are available for this course.</p>
            )}
          </div>
        </section>

        <section className="course-features">
          <h2>Why this course</h2>
          <div className="features-grid">
            <div className="feature-item">
              <FaCheck />
              <div>
                <h4>Hands-on learning</h4>
                <p>Build real MERN applications from scratch with guided lessons.</p>
              </div>
            </div>
            <div className="feature-item">
              <FaCheck />
              <div>
                <h4>Trusted instructor</h4>
                <p>Learn from {instructor}, an experienced full-stack developer.</p>
              </div>
            </div>
            <div className="feature-item">
              <FaCheck />
              <div>
                <h4>Complete roadmap</h4>
                <p>From architecture to deployment, everything you need for modern web apps.</p>
              </div>
            </div>
            <div className="feature-item">
              <FaCheck />
              <div>
                <h4>Lifetime access</h4>
                <p>Revisit course content anytime and continue learning at your own pace.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default CourseDetails