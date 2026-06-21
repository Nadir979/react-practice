
import { useState } from 'react'
import './App.css'

function App() {

  const [selectedMode, setSelectedMode] = useState('')

  const payments = [
    { id: 'UPI', info: 'Instant transfer via upi' },
    { id: 'Card', info: 'Pay using credit and debit card' },
    { id: 'COD', info: 'Pay when the orders arrives' }
  ]


  return (
    <>
      {payments.map(item => {
        return (

          <label key={item.id} htmlFor={item.id}>
            <input
              type='radio'
              id={item.id}
              checked={selectedMode === item.id}
              name='payments'
              value={item.id}
              onChange={(e) => setSelectedMode(e.target.value)}
            />
            {item.id}
          </label>
        )
      })}

      <p>Mode of payments: {selectedMode}</p>
      <p>Details: {payments.find(obj => obj.id === selectedMode).info}</p>

    </>
  )
}

export default App
