import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Course from '../../Components/Course/Course'
import { api } from '../../Utils/api'

export const CourseList = () => {

  return (
    <div>
      <div className="course_wrapper">
        <h2>In-Demand <span>Courses</span></h2>
        <div className="course_container">
          <Courses />
        </div>
      </div>
    </div>
  )
}

export const Courses = () => {
  const [courseList, setCourseList] = useState([]);
  const getList = async () => {
    try{
      let resp = await api.get("/courses/all");
      setCourseList(resp?.data?.courses);
    } catch(error){
      console.log(error);
    }
  }

  useEffect(()=>{
    getList()
  },[])

  return (<>
    {courseList && courseList.map((course, index) => {
      return <Course key={index} course={course} />
    })}
  </>);
}
