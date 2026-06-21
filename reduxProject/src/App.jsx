
// import { useEffect } from 'react';
import './App.css'
// import { useDispatch } from 'react-redux'
// import { fetchWeather } from './redux/actions/weatherAction';
import Search from './components/Search';

function App() {

  // const state = useSelector(state=>state);
  // console.log(state)
  
  // const dispatch = useDispatch();

  // useEffect(()=>{
  //   dispatch(fetchWeather('Noida'))
  // })

  return (
    <>
      <Search/>
    </>
  )
}

export default App
