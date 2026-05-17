import React, { use, useState } from 'react'
import { Link } from 'react-router'
import { FaLock, FaEnvelope } from 'react-icons/fa'
import './Auth.css'
import { Input } from '../../Components/Theme/Input/input'
import useAuthContext from '../../Context/authContext'

const form = [
  {
    label: "Email Address",
    name: "email",
    type: "text",
    placeholder: "Enter your email",
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    leftIcon: <FaEnvelope className="input-icon" />
  },
  {
    label: "Password",
    name: "password",
    type: "text",
    placeholder: "Create a password",
    regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    leftIcon: <FaLock className="input-icon" />
  }
]

const Login = () => {
  const { handleLogin } = useAuthContext(); 
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    form.forEach(element => {
      if (!formData[element.name]) {
        newErrors[element.name] = `${element.label} is required`
      } else if (!element.regex.test(formData[element.name])) {
        newErrors[element.name] = `Please enter a valid ${element.name}`
      }
    });

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return;

    try{
      await handleLogin("login", formData);
    } catch(error){
      console.error("Login failed:", error);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <div className="auth-header">
          <h1>Join EduKative</h1>
          <p>Login to your account and start learning</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {
            form.map((field, index) => {
              return <Input
                key={index}
                field={field}
                value={formData[field.name]}
                onChange={handleChange}
                error={errors[field.name]}
              />
            })
          }
          <div className='auth-header'>
            <button type="submit" className="auth-btn primary">
              Login
            </button>
            <p>Don't have an account? <Link to="/register">Sign up</Link></p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login