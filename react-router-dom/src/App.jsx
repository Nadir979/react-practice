
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Help from './pages/Help'
import DetailContact from './pages/DetailContact'
import A1 from './pages/A1'
import A2 from './pages/A2'

function App() {


  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />}>
          <Route path='a1' element={<A1 />} />
          <Route path='a2' element={<A2 />} />
        </Route>
        <Route path='/contact' element={<Contact />} />
        <Route path='/contact/:id' element={<DetailContact />} />
        <Route path='/help' element={<Navigate to='/' replace />} />
      </Routes>

    </>
  )
}

export default App
