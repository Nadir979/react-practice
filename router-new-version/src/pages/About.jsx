import React from 'react'
import { useLoaderData } from 'react-router-dom'

const About = () => {

  const data = useLoaderData();
  console.log(data);

  return (
    <div>
      About
      {data.map((item) => {
        return (
          <p key={item}>{item.name}</p>
        )
      })}
    </div>
  )
}

export default About