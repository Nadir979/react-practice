import { useState } from 'react';
import './App.css'
import { useCounter } from './custom-hook/useCounter'
import { useCardLook } from './custom-hook/useCardLook';
import Alpha from './components/Alpha'


function App() {

  const [inputValue, setInputValue] = useState('');

  const { count, increment, decrement, setByValue } = useCounter(0);

  const AlphaWithCardLook = useCardLook(Alpha)

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <br />
      <br />

      <input
        type='number'
        className='border'
        value={inputValue}
        placeholder='Enter number'
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={() => setByValue(inputValue)}>Set Value</button>

      <AlphaWithCardLook user='Development' />

    </div>
  )
}

export default App