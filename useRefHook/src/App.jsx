
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  
  const [randomNumber, setRandomNumber] = useState(0);

  const renderCountRef = useRef(0);

  const generateRandomNumber = () => {
    const no = Math.floor(Math.random()*100);
    setRandomNumber(no)
  }

  useEffect(()=>{
    console.log("re render triggered");
    renderCountRef.current += 1;
  })

  return (
    <>
    <h1>{randomNumber}</h1>
    <h2>Re-render Count: {renderCountRef.current}</h2>
      <button onClick={generateRandomNumber}>Generate Random Number</button>  
    </>
  )
}

export default App
