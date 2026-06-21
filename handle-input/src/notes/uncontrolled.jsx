
import { useRef } from 'react';
import './App.css'

function App() {

   const inputRef = useRef(null);


   function submit() {
      console.log(inputRef.current.value)
   }

   return (
      <>
         <input
            type='text'
            placeholder='Enter Name'
            ref={inputRef}
         />

         <br />
         <br />

         <button onClick={submit}>Submit</button>
         <br />
         <br />

         <h1>{inputRef?.current?.value}</h1>
      </>
   )
}

export default App
