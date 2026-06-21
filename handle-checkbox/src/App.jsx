
import { useState } from 'react'
import './App.css'

function App() {

  const [languages, setLanguages] = useState([]);
  
  console.log(languages);

  const handleChange = (e) => {
    
    setLanguages(prevLanguages => {
      return (
        prevLanguages.includes(e.target.value) 
        ? prevLanguages.filter(item => item !== e.target.value)
        : [...prevLanguages, e.target.value]
      )
    })
  }

  return (
    <>
      {/* html */}
      <label htmlFor='html'>
        <input
          id='html'
          type='checkbox'
          value='html'
          checked={languages.includes('html')}
          onChange={handleChange} />
        HTML
      </label>
      <br />

      {/* CSS */}
      <label htmlFor='css'>
        <input
          id='css'
          type='checkbox'
          value='css'
          checked={languages.includes('css')}
          onChange={handleChange} />
        CSS
      </label>
      <br />

      {/* JS */}
      <label htmlFor='js'>
        <input
          id='js'
          type='checkbox'
          value='js'
          checked={languages.includes('js')}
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
