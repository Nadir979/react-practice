import React from 'react'
import { Outlet } from 'react-router-dom'


const About = () => {
  return (

    <>
      <Outlet/>
      <h1>This is about page</h1>
      <div className='w-20 h-20 bg-amber-500'></div>
    </>
  )
}

export default About