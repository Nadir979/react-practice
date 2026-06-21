
import { useState } from 'react'
import './App.css'

function App() {

   const [paymentMode, setPaymentMode] = useState('');

   console.log(paymentMode)

   return (
      <>
         <select value={paymentMode} onChange={(e) => { setPaymentMode(e.target.value) }}>
            <option value=''>---Select Option---</option>
            <option value='upi'>UPI</option>
            <option value='cod'>COD</option>
            <option value='card'>Card</option>
         </select>
      </>
   )
}

export default App
