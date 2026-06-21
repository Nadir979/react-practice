
import { useRef } from 'react'
import './App.css'

function App() {

   const inputRef = useRef();

   const handleFocus = () => {
      inputRef.current.focus()
      // console.log(inputRef.current)
   }

   return (
      <>
         <input ref={inputRef} type='text' placeholder='Enter name' />
         <button onClick={handleFocus}>Focus</button>
      </>
   )
}

export default App
