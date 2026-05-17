import React from 'react'
import { SiEducative } from 'react-icons/si'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa'
import './Footer.css'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <SiEducative />
              <h3>Edu<span>Kative</span></h3>
            </div>
            <p>Empowering learners worldwide with quality education and skill development. Transform your career with our comprehensive online courses.</p>
            <div className="social-links">
              <Link to="#" className="social-link"><FaFacebook /></Link>
              <Link to="#" className="social-link"><FaTwitter /></Link>
              <Link to="#" className="social-link"><FaInstagram /></Link>
              <Link to="#" className="social-link"><FaLinkedin /></Link>
              <Link to="#" className="social-link"><FaYoutube /></Link>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/instructors">Instructors</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/categories/web-development">Web Development</Link></li>
              <li><Link to="/categories/data-science">Data Science</Link></li>
              <li><Link to="/categories/business">Business</Link></li>
              <li><Link to="/categories/design">Design</Link></li>
              <li><Link to="/categories/marketing">Marketing</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><Link to="/help-center">Help Center</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/refund-policy">Refund Policy</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 EduKative. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy-policy">Privacy</Link>
              <Link to="/terms-of-service">Terms</Link>
              <Link to="/cookies-policy">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer