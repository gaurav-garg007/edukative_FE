import React from 'react'
import Hero from './hero.jsx'
import Trusted from './trusted.jsx'
import Detail from './Detail.jsx'
import Info from './Info.jsx'
import Footer from '../../Components/Footer/Footer'
import { CourseList } from './CourseList.jsx'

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
