
import { useRef } from 'react'
import './App.css'

function App() {

   const divRef = useRef();

   const handleClick = () => {
      divRef.current.style.backgroundColor = "blue";
      divRef.current.style.borderRadius = "100%";
      divRef.current.click()
      // console.log(inputRef.current)
   }

   return (
      <>
         <div onClick={() => { console.log("div pe click hua") }} ref={divRef} className='bg-red-500 w-40 h-40 rounded-lg'></div>
         <button onClick={handleClick}>Focus</button>
      </>
   )
}

export default App
