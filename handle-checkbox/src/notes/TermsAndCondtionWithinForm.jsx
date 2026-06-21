
import { useState } from 'react'
import './App.css'

function App() {

   const [formData, setFormData] = useState({
      email: '',
      tc: false,
   });


   const handleChange = (e) => {
      // const key = e.target.name;

      const { name, value, type, checked } = e.target;

      setFormData({
         ...formData,
         [name]: type === 'checkbox' ? checked : value
      });
   }


   function submitHandler(e) {
      e.preventDefault()
      console.log(formData);
   }


   return (

      <form onSubmit={submitHandler}>
         <input
            type='text'
            name='email'
            placeholder='Enter email'
            value={formData.email}
            onChange={handleChange}
         />
         <br /> <br />
         {/* terms and conditions */}
         <label htmlFor='tc'>
            <input
               id='tc'
               type='checkbox'
               name='tc'
               checked={formData.tc}
               onChange={handleChange}
            />
            Terms & Conditions
         </label>
         <br />
         <br />

         <button type='submit'>Submit</button>

      </form>
   )
}

export default App
