
import './App.css'
import UserCard from './components/UserCard'
import nadir from './assets/nadir.jpg'
import Akbar from './assets/akbar.webp'
import Jahangir from './assets/jahangir.jpg'


function App() {
  

  return (
    <div className='container'>
      <UserCard name='Nadir Hasan' desc='desc1' image={nadir} style={{"borderRadius":"10px"}}/>
      <UserCard name='Akbar' desc='desc1' image={Akbar} style={{"borderRadius":"10px"}}/>
      <UserCard name='Jahangir' desc='desc1' image={Jahangir} style={{"borderRadius":"10px"}}/>
    </div>
  )
}

export default App
