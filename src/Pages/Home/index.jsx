import React from 'react'
import Hero from './Hero'
import Trusted from './Trusted'
import Detail from './Detail'
import Info from './Info'
import Footer from '../../Components/Footer/Footer'
import { CourseList } from './CourseList'

function Home() {
  return (
    <>
      <Hero />
      <Trusted />
      <Detail />
      <CourseList />
      <Info />
    </> 
  )
}

export default Home;