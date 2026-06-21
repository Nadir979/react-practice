import { useCart } from '../context/Cart'


const Item = (props) => {

   const cart = useCart();

   return (
      <div>
         <h4>{props.name}</h4>
         <p>{props.price}Price: $</p>
         <button onClick={() => cart.setItems([...cart.items, { name: props.name, price: props.price }])}>Add To Cart</button>
      </div>
   )
}

export default Item