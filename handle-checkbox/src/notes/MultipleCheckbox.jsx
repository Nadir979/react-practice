
import { useState } from 'react'
import './App.css'

function App() {

   const [isHtml, setIsHtml] = useState(false);
   const [isCss, setIsCss] = useState(false);
   const [isJs, setIsJs] = useState(false);



   return (
      <>
         {/* html */}
         <label htmlFor='html'>
            <input
               id='html'
               type='checkbox'
               checked={isHtml}
               onChange={(e) => setIsHtml(e.target.checked)} />
            HTML
         </label>
         <br />

         {/* CSS */}
         <label htmlFor='css'>
            <input
               id='css'
               type='checkbox'
               checked={isCss}
               onChange={(e) => setIsCss(e.target.checked)} />
            CSS
         </label>
         <br />

         {/* JS */}
         <label htmlFor='js'>
            <input
               id='js'
               type='checkbox'
               checked={isJs}
               onChange={(e) => setIsJs(e.target.checked)} />
            JS
         </label>
         <br />
         <br />

         {isHtml && 'HTML Selected'}
         <br />
         {isCss && 'CSS Selected'}
         <br />
         {isJs && 'JS Selected'}

      </>
   )
}

export default App
