import React, { useState } from 'react'
import { Link } from 'react-router'
import { FaEye, FaEyeSlash, FaUser, FaLock, FaEnvelope, FaPhone } from 'react-icons/fa'
import './Auth.css'
import { Input } from '../../Components/Theme/Input/input'
import useAuthContext from '../../Context/authContext'

const form = [
  {
    label: "Name",
    name: "username",
    type: "text",
    placeholder: "Enter your name",
    regex: /^[A-Za-z ]{2,50}$/,
    leftIcon: <FaUser className="input-icon" />
  },
  {
    label: "Email Address",
    name: "email",
    type: "text",
    placeholder: "Enter your email",
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    leftIcon: <FaEnvelope className="input-icon" />
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "text",
    placeholder: "Enter your phone number",
    regex: /^[0-9]{10}$/,
    leftIcon: <FaPhone className="input-icon" />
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

const Register = () => {
  const { handleLogin } = useAuthContext(); 
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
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
      await handleLogin("register", {...formData, role: "user"});
    } catch(error){
      console.error("Registration failed:", error);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <div className="auth-header">
          <h1>Join EduKative</h1>
          <p>Create your account and start learning</p>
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

          <button type="submit" className="auth-btn primary">
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register