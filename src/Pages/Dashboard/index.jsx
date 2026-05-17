import React, { useEffect } from 'react'
import useAuthContext from '../../Context/authContext'
import { useOrderContextHook } from '../../Context/orderContext'
import { Courses } from '../Home/CourseList'
import './Dashboard.css'

function Dashboard() {
  const { user } = useAuthContext()
  const { handleGetCart, cartList } = useOrderContextHook()
  const displayName = user?.name || user?.firstName || user?.email?.split('@')[0] || 'Student'

  useEffect(() => {
    if(Object.entries(cartList)?.length === 0 ){
      handleGetCart();
    }
  }, [])

  return (
    <div className="dashboard-page">
      <div className="dashboard-courses-header">
        <h2>Welcome, {displayName}  </h2>
        <p>Choose from our top courses and start learning today.</p>
      </div>
      
      <h2 className='my_course_heading'>Explore courses</h2>
      <div className='course_containers'>
        <Courses />
      </div>
    </div>
  )
}

export default Dashboard