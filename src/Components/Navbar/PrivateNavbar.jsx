import React, { useState } from 'react'
import { SiEducative } from 'react-icons/si'
import { FaUser, FaChevronDown, FaBars, FaShoppingCart } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router'
import useAuthContext from '../../Context/authContext'
import Sidebar from './Sidebar'
import './Navbar.css'
import { useOrderContextHook } from '../../Context/orderContext'

function PrivateNavbar() {
  const { navigate } = useNavigate();
  const { user, handleLogout } = useAuthContext();
  const { cartList } = useOrderContextHook();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const displayName = user?.name || user?.firstName || user?.email?.split('@')[0] || 'User'

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen)
  }

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <nav className="nav">
        <div className="navigation container-fluid">
          <div className="nav-left">
            <button className="hamburger-menu" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <FaBars />
            </button>
            <Link to="/dashboard" className="brand-link">
              <div className="nav_header">
                <div className="logo"><SiEducative /></div>
                <h2 className="nav_logo"><span>Edu</span>Kative</h2>
              </div>
            </Link>
          </div>

          <div className="nav_buttons">
            {cartList && <Link to={"/cart"} className="cart-button" type="button" aria-label="View cart">
              <FaShoppingCart className="cart-icon" />
              <span className="cart-count">{Object.keys(cartList).length}</span>
            </Link>}
            <div className="profile-dropdown">
              <button className="profile-btn" onClick={toggleDropdown}>
                <div className="profile-avatar">
                  <FaUser />
                </div>
                <span className="profile-name">{displayName}</span>
                <FaChevronDown className={`dropdown-icon ${dropdownOpen ? 'open' : ''}`} />
              </button>
              
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <p className="dropdown-email">{user?.email}</p>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Dashboard
                  </Link>
                  <Link to="/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    My Courses
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout" onClick={() => {
                    handleLogout()
                    setDropdownOpen(false)
                  }}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default PrivateNavbar