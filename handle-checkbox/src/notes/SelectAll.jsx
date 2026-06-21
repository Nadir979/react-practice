
import { useState } from 'react'
import './App.css'

function App() {

   const [languages, setLanguages] = useState({
      html: false,
      css: false,
      js: false
   });

   const handleChange = (e) => {
      const key = e.target.name;
      setLanguages({ ...languages, [key]: e.target.checked });
   }

   const isAllChecked = Object.values(languages).every(Boolean)
   console.log(isAllChecked)

   function handleSelectAll(e) {
      setLanguages({
         html: e.target.checked,
         css: e.target.checked,
         js: e.target.checked

      })
   }

   return (
      <>
         {/* Select All */}
         <label htmlFor='select'>
            <input
               id='select'
               type='checkbox'
               // name='select'
               checked={isAllChecked}
               onChange={handleSelectAll}
            />
            Select All
         </label>
         <br />

         {/* html */}
         <label htmlFor='html'>
            <input
               id='html'
               type='checkbox'
               name='html'
               checked={languages.html}
               onChange={handleChange} />
            HTML
         </label>
         <br />

         {/* CSS */}
         <label htmlFor='css'>
            <input
               id='css'
               type='checkbox'
               name='css'
               checked={languages.css}
               onChange={handleChange} />
            CSS
         </label>
         <br />

         {/* JS */}
         <label htmlFor='js'>
            <input
               id='js'
               type='checkbox'
               name='js'
               checked={languages.js}
               onChange={handleChange} />
            JS
         </label>
         <br />
         <br />

         {languages.html && 'HTML Selected'}
         <br />
         {languages.css && 'CSS Selected'}
         <br />
         {languages.js && 'JS Selected'}

      </>
   )
}

export default App
