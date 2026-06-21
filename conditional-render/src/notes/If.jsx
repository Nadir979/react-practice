
import './App.css'

const App = () => {

  const option = 'c';

  if (option === 'a') {
    return (
      <>
        <h1>Component A</h1>
      </>
      
    )
  }
  if (option === 'b') {
    return (
      <>
        <h1>Component B</h1>
      </>
      
    )
  }
  if (option === 'c') {
    return (
      <>
        <h1>Component C</h1>
      </>
      
    )
  }
  
  return(
    <h1>Other Components</h1>
  )
}

export default App