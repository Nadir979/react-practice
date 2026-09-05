import { useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent'

function App() {

  const [bgColor, setBgColor] = useState(null);

  // we can pass data from child to parent component using:- "CALLBACK FUNCTION"
  const getColor = (color) => {
    setBgColor(color);
  }

  return (
    <>
      <div className='container'>
      <h2>Type any color below in input field, it will reflect in the box</h2>
        <div className='box' style={{ background: `${bgColor}`}}></div>
        <ChildComponent getColor={getColor} />
      </div>
    </>
  )
}

export default App
