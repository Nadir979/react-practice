import { useState } from "react"
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";


const Home = () => {
  
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    setLoading(true);

    setTimeout(()=>{
      navigate('/products')
    },1200)
  }

  if(loading) return <Loader/>

  return (
    <div className='flex items-center justify-center flex-col gap-8'>

      <h1 className='mt-30 text-amber-500 text-4xl font-medium'>Let's Shop!!</h1>

      <button onClick={handleContinue}>Continue</button>
    </div>
  )
}

export default Home