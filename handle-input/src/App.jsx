import { useState } from 'react';
import './App.css';

const App = () => {


  // const [name, setName] = useState('');
  // const [email, setEmail] = useState('');

  // const nameHandler = (e) => {
  //   setName(e.target.value)
  // }

  // const emailHandler = (e) => {
  //   setEmail(e.target.value)
  // }


  // const clearHandler = () => {
  //   setName("");
  //   setEmail("");
  // }

  const [data, setData] = useState({
    name: '',
    email: '',
    phoneNumber: ''
  });

  console.log(data);

  function inputHandler(e){
    const {name, value} = e.target;
    setData(prev => ({...prev, [name]:value}));
  }

  function clearHandler() {
    setData({
      name: '',
      email: '',
      phoneNumber: ''
    })
  }


  return (
    <div>
      <input
        type='text'
        name='name'
        placeholder='Enter name'
        onChange={inputHandler}
        value={data.name}
      />

      <br /> <br />

      <input
        type='text'
        name='email'
        placeholder='Enter email'
        onChange={inputHandler}
        value={data.email}
      />

      <br /> <br />


      <input
        type='number'
        name='phoneNumber'
        placeholder='Enter phone number'
        onChange={inputHandler}
        value={data.phoneNumber}
      />

      <br /> <br />

      <button onClick={clearHandler}>Clear</button>

      <p>{data.name}</p>
      <p>{data.email}</p>
      <p>{data.phoneNumber}</p>
    </div>
  )
}

export default App