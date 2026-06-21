import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'
import Loader from './Loader';

const SingleProduct = () => {

  // const navigate = useNavigate();

  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);

  

  useEffect(() => {
    const fetchData = async () => {
    setLoading(true);
    const response = await axios(`https://fakestoreapi.com/products/${id}`)
    setProduct(response.data);
    setLoading(false);
  }
    fetchData()
  })

  if (loading) return <Loader />


  return (
    <div className=' rounded-lg flex flex-col items-center py-10'>

      <img className='aspect-square object-contain p-4 group-hover:scale-90 transition-all duration-600' src={product.image} alt='' />

      <div className='p-5 flex flex-col items-center max-w-240'>
        <h1 className='text-4xl group-hover:text-blue-500'>{product.title}</h1>


        {/* rating and count */}
        <div className='flex gap-3 mt-7'>
          <p className='bg-green-600 w-fit px-1 rounded-sm font-bold text-sm'
          >
            <span>⭐</span>
            {product?.rating?.rate}
          </p>
          <p>{product?.rating?.count}</p>
        </div>

        <p className='font-medium text-white/70 mt-3 mb-7'>{product.price} Rs</p>

        <p>{product.description}</p>
      </div>
    </div>
  )
}

export default SingleProduct