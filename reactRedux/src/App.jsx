
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { addToProduct, increment } from './redux/action/productAction';
import Products from './Products';



function App() {

  const dispatch = useDispatch();

  //eslint-disable-next-line
  const state = useSelector((state) => {
    return state;
  });
  // console.log(state);

  const handleAddToProduct = () => {
    dispatch(addToProduct({
      id: 1,
      name: 'Samsung',
    }))
  }

  const handelIncrement = () => {
    dispatch(increment())
  }

  return (
    <>
      <h2>React Redux</h2>
      <button onClick={handleAddToProduct}>Add Product</button>
      <br/>
      <br/>
      <button onClick={handelIncrement}>Count</button>

      <Products/>
    </>
  )
}

export default App
