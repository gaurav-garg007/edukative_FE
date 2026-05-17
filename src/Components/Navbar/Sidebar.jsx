import React from 'react'
import { Link } from 'react-router'
import { FaTh, FaBook, FaTimes } from 'react-icons/fa'
import './Sidebar.css'

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Navigation</h3>
          <button className="sidebar-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link 
            to="/dashboard" 
            className="sidebar-item"
            onClick={onClose}
          >
            <FaTh className="sidebar-icon" />
            <span>Dashboard</span>
          </Link>

          <Link 
            to="/dashboard" 
            className="sidebar-item"
            onClick={onClose}
          >
            <FaBook className="sidebar-icon" />
            <span>My Courses</span>
          </Link>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
