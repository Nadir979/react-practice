import './App.css'

const App = () => {

  const option = 'c';

  return (
    <div>
      {
        option === 'a' ?
          <h2>Component A</h2>
          :
          (option === 'b' ?
            <h2>Component B</h2>
            :
            <h2>Other Component</h2>
          )
      }
    </div>
  )
}

export default App