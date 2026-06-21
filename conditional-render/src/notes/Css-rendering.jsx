import React from 'react'
import './App.css';



const App = () => {

  const color = '';

  return (
    <h1 className={`${color==='green' ? 'bg-green-500' : 'bg-blue-500'}`}>
      Hello how are you!!
    </h1>
  )
}

export default App