import React, { useState } from 'react'
import './App.css'


const App = () => {

  const [content, setContent] = useState(false);

  return (
    <div>

      <button onClick={() => setContent(!content)}>
        {content ? 'Hide Content' : 'Show Content'}
      </button>
      {
        content && <h2 style={{marginTop:'40px'}}>🎉 This is the content that apppears and disappears.</h2>
      }


    </div>
  )
}

export default App