
import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  
  const [name, setName] = useState('');

  return (
    <>
      <Card title="Card 1" name={name} setName={setName}/>
      <Card title="Card 2" name={name} setName={setName}/>
      {/* <p>I am inside parent component and value of name is: {name}</p> */}
    </>
  )
}

export default App
