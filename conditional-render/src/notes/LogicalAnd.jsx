import React from 'react'

const App = () => {

  const hasMessage = "Hello Everyone!!";

  return (
    <div>
      {/* {
      hasMessage ? <h1>{hasMessage}</h1> : null
    } */}

      {
        hasMessage && <h1>{hasMessage}</h1>
      }
    </div>
  )
}

export default App