
import { useState } from 'react'
import './App.css'

function App() {
  
  const [theme, setTheme] = useState('light');

  function changeTheme(){
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className={`container ${theme}`}>
      <button onClick={changeTheme}>Change Theme!</button>
    </div>
  )
}

export default App
