
import { useState } from 'react'
import './App.css'

function App() {

   const [isChecked, setIsChecked] = useState(false);

   console.log(isChecked);

   const onChange = (e) => {
      setIsChecked(e.target.checked)
   }

   return (
      <>

         <label htmlFor='cb'>
            <input id='cb' type='checkbox' checked={isChecked} onChange={onChange} />
            Terms and Conditions
         </label>

      </>
   )
}

export default App
