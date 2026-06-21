import React, { useState } from 'react'



const controlled = () => {

   const [state, setState] = useState('');


   return (
      <div>
         <input
            type='text'
            value={state}
            placeholder='Enter name'
            onChange={(e) => { setState(e.target.value) }}
         />

         <br />
         <br />

         <button onClick={() => setState('')}>Clear</button>

         <br />
         <br />

         <h1>{state}</h1>
      </div>
   )
}

export default controlled