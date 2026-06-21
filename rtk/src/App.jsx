
import { useDispatch } from 'react-redux'
import './App.css'
import Counter from './components/Counter'
import User from './components/User'
import { useEffect } from 'react'
import { fetchUser } from './store/features/user/userSlice'

function App() {
  
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(fetchUser())
  })

  return (
    <>
      <Counter/>
      <User/>
    </>
  )
}

export default App
