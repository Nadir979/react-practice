
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [password, setPassword] = useState();
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharacterAllowed, setIsCharacterAllowed] = useState(false);
  const [savedPassword, setSavedPassword] = useState([]);
  
  const passwordRef = useRef(null)

  const generatePassword = () => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if (isNumberAllowed) str += "0123456789"
    if (isCharacterAllowed) str += "!~`@$#^&*"

    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length)
      let characterPicked = str.charAt(randomIndex)
      pass += characterPicked
    }

    setPassword(pass)
  }


  useEffect(() => {
    generatePassword();
  }, [length, isNumberAllowed, isCharacterAllowed])


  const copyPasswordToClipboard = () => {
    navigator.clipboard.writeText(password);
    passwordRef.current.select(); 
  }

  return (
    <>
      <div className='flex flex-col gap-5 max-w-120 mx-auto select-none'>

        <h1 className='text-center mt-5 font-bold'>
          Password Generator
        </h1>

        <input
          className='outline-none px-3 bg-amber-100 rounded-md py-1 text-black'
          type='text'
          placeholder='Password'
          readOnly={true}
          value={password}
          ref={passwordRef}
        />
        {/* <br/> */}

        <input
          type='range'
          min={0}
          max={20}
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />

        <label htmlFor='numberAllowed'>
          <input
            type='checkbox'
            id='numberAllowed'
            checked={isNumberAllowed}
            onChange={(e) => setIsNumberAllowed(e.target.checked)}
          />
          Number Allowed
        </label>

        <label htmlFor='characterAllowed'>
          <input
            type='checkbox'
            id='characterAllowed'
            checked={isCharacterAllowed}
            onChange={(e) => setIsCharacterAllowed(e.target.checked)}
          />
          Character Allowed
        </label>

        <button
          className='bg-blue-500 px-3 py-2 rounded-lg cursor-pointer'
          onClick={copyPasswordToClipboard}
        >
          Copy Password
        </button>


        <button
          className='bg-blue-500 px-3 py-2 rounded-lg cursor-pointer'
          onClick={() => {
            setLength(8);
            setIsNumberAllowed(false);
            setIsCharacterAllowed(false);
          }}
        >
          Reset Password
        </button>


        <button
          className='bg-blue-500 px-3 py-2 rounded-lg cursor-pointer'
          onClick={() => {
            setSavedPassword(prevPass => ([...prevPass, password]))
          }}
        >
          Save Password

        </button>

        {savedPassword.map((item) => {
          return (
            <p key={item}>{item}</p>
          )
        })}
      </div>
    </>
  )
}

export default App
