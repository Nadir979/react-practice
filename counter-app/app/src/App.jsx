import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);

  function increment(){
    setCount(count + 1)
  }

  function decrement(){
    setCount(count - 1)
  }


  return (
    <>
      <h1>Counter App</h1>
      <p>Count : {count}</p>

      <div className='buttons'>
        <button onClick={increment}>➕ Increment</button>
        <button onClick={decrement}>➖ Decrement</button>
        <button onClick={()=>{setCount(0)}}>🔄️ Reset</button>
      </div>

    </>
  )
}

export default App
