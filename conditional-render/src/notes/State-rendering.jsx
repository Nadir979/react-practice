import React, { useState } from 'react'
import './App.css';



const App = () => {

  const [toggle, setToggle] = useState(false);

  return (
    <>
      {
        toggle ? (
          <h1>toggle is true</h1>
        ) : (
          <h1>toogle is false</h1>
        )
      }

      <button onClick={()=>setToggle(!toggle)}>
        Toggle
      </button>


    </>
  )
}

export default App