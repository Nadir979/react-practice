
import { useState } from 'react'
import './App.css'
import data from './notes/data';

function App() {
  
  const [selectCountry, setSelectCountry] = useState(''); 
  const [selectedCity, setSelectedCity] = useState('')

  console.log(selectCountry, selectedCity)

  return (
    <>
      <select value={selectCountry} onChange={(e)=>{setSelectCountry(e.target.value); setSelectedCity('')}}>

        <option value=''>---Select Country---</option>
        {Object.keys(data).map((item)=>{
          return(
            <option key={item} value={item}>{item}</option>
          )
        })}
      </select>

      {selectCountry && (
        <select value={selectedCity} onChange={(e) => {
          {setSelectedCity(e.target.value)}
        }}>
          <option value=''>---Select City---</option>
          {data[selectCountry].map((item) => {
            return(
              <option key={item} value={item}>{item}</option>
            )
          })}
        </select>
      )}
      <br/>
      <br/>
      <br/>

      <p>Country : {selectCountry} <br/> City : {selectedCity}</p>
    </>
  )
}

export default App
