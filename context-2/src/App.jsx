
import './App.css'
import Cart from './components/Cart'
import Item from './components/Item'

function App() {


  return (
    <>
      
      <Item name='Mackbook Pro' price={20000} />
      <Item name='Pendrive' price={100} />
      <Item name='Mobile' price={10000} />

      <Cart />
    </>
  )
}

export default App
