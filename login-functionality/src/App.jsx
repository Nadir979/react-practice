
import { useState, useEffect } from 'react';
import './App.css'

// initialization function
function getInitialLoginState() {
  const storedUser = localStorage.getItem('userData');
  const loginTime = localStorage.getItem('loginTime');

  if (storedUser && loginTime) {
    const currentTime = new Date().getTime();
    const elapsedTime = (currentTime - parseInt(loginTime)) / 1000;
    const FIVE_MINUTES = 5 * 60;

    if (elapsedTime < FIVE_MINUTES) {
      const user = JSON.parse(storedUser);
      const remaining = Math.floor(FIVE_MINUTES - elapsedTime);
      return { isLoggedIn: true, userData: user, timeRemaining: remaining };
    } else {
      localStorage.removeItem('userData');
      localStorage.removeItem('loginTime');
    }
  }
  return { isLoggedIn: false, userData: null, timeRemaining: 300 };
}

function App() {

  const [data, setData] = useState({ name: '', email: '', password: '' });
  const initialState = getInitialLoginState();
  const [isLoggedIn, setIsLoggedIn] = useState(initialState.isLoggedIn);
  const [userData, setUserData] = useState(initialState.userData);
  const [timeRemaining, setTimeRemaining] = useState(initialState.timeRemaining);


  useEffect(() => {
    if (!isLoggedIn || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLoggedIn, timeRemaining]);

  function inputHandler(e) {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (!data.name || !data.email || !data.password) {
      alert('Fill all the fields!');
      return;
    }

    // Data store in local storage
    localStorage.setItem('userData', JSON.stringify(data));
    localStorage.setItem('loginTime', new Date().getTime().toString());

    // State update karo
    setUserData(data);
    setIsLoggedIn(true);
    setTimeRemaining(300);

    // Form clear karo
    setData({ name: '', email: '', password: '' });
  }

  function handleLogout() {
    localStorage.removeItem('userData');
    localStorage.removeItem('loginTime');
    setIsLoggedIn(false);
    setUserData(null);
    setData({ name: '', email: '', password: '' });
    setTimeRemaining(300);
  }

  // Format time function - mm:ss mein show karega
  // const formatTime = (seconds) => {
  //   const mins = Math.floor(seconds / 60);
  //   const secs = seconds % 60;
  //   return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  // };

  return (
    <div className='container'>
      {!isLoggedIn ? (
        // Login Form
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>

          <label htmlFor='name'>Name:</label>
          <input
            className='input'
            type='text'
            name='name'
            id='name'
            placeholder='Enter name'
            onChange={inputHandler}
            value={data.name}
          />

          <br /> <br />
          <label htmlFor='email'>Email:</label>
          <input
            type='text'
            name='email'
            id='email'
            placeholder='Enter email'
            onChange={inputHandler}
            value={data.email}
          />

          <br /> <br />
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            name='password'
            id='password'
            placeholder='Enter password'
            onChange={inputHandler}
            value={data.password}
          />

          <br /> <br />

          <button type='submit'>Submit</button>
        </form>
      ) : (
        // Welcome Page
        <div className='welcome-container'>
          <h1>🎉 Welcome, {userData?.name}!</h1>
          <div className='session-info'>
            {/* <p className='timer'>Session expires in: <span className='time'>{formatTime(timeRemaining)}</span></p> */}
            <p style={{fontSize: '0.9rem', color: 'white'}}>You have to login again after 5 minutes.</p>
          </div>

          <button onClick={handleLogout} className='logout-btn'>Logout</button>
        </div>
      )}
    </div>
  )
}

export default App
