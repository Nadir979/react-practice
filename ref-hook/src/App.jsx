import { useRef } from 'react'

import './App.css'

function App() {

  // const [time, setTime] = useState(0)

  // let timerRef = useRef(null);

  // function startTimer(){
  //   timerRef.current = setInterval(()=>{
  //     setTime(time => time + 1)
  //   }, 1000)
  // }

  // function stopTimer(){
  //   clearInterval(timerRef.current)
  //   timerRef.current = null
  // }

  // function resetTimer(){
  //   stopTimer();
  //   setTime(0);
  // }

  

  let btnRef = useRef();

  function changeColor(){
    btnRef.current.style.backgroundColor = '#' + (Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'))
  }

  return (
    <>

    <span style={{padding:'10px 50px', borderRadius:'5px', color:'black', fontWeight:'700'}} ref={btnRef}>Display</span>
    <br/>
    <br/>
    <button onClick={changeColor}>Change Color</button>


      {/* <h1>StopWatch: {time} seconds</h1>

      <button onClick={startTimer}>
        Start
      </button>

      <br/>
      <br/>


      <button onClick={stopTimer}>
        Stop
      </button>

      <br/>
      <br/>


      <button onClick={resetTimer}>
        Reset
      </button> */}
    </>
  )
}

export default App
