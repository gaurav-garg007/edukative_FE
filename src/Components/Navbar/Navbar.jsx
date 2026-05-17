import React from 'react'
import { SiEducative } from 'react-icons/si'
import { Link } from 'react-router'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="nav">
      <div className="navigation container">
        <Link to="/" className="brand-link">
          <div className="nav_header">
            <div className="logo"><SiEducative /></div>
            <h2 className="nav_logo"><span>Edu</span>Kative</h2>
          </div>
        </Link>

        <div className="links">
          <ul>
            <li><Link to="/">Courses</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="nav_buttons">
          <Link to="/login" className="button-link">
            <button className="button secondary">Login</button>
          </Link>
          <Link to="/register" className="button-link">
            <button className="button primary">Register</button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar