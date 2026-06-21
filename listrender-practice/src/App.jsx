
import './App.css'
import data from './data.json'

function App() {

  console.log(data);

  return (
    <>
      <div className=' w-full flex flex-col gap-5 p-6'>
        {data.map((phoneDetails, index) => {
          return (
            <div key={index} className='flex bg-[#282828] p-3 rounded-lg'>

              {/* image */}
              <div className='w-1/4'>
                <img src={phoneDetails.image} alt='' />
              </div>

              {/* details */}
              <div className='flex-1'>
                <h1>{phoneDetails.title}</h1>
                <p className='my-1'> ⭐{phoneDetails.rating} | {phoneDetails.reviews}</p>
                <ul className='my-3'>
                  {phoneDetails.details.map((item, index) => {
                    return (
                      <li key={index} className='list-disc ml-6'>{item}</li>
                    )
                  })}
                </ul>

                <p className='text-green-500'>{phoneDetails.offers.exchangeOffer}</p>
                <p className='text-green-300 mt-2'>{phoneDetails.offers.bankOffer}</p>

              </div>

              {/* pricing */}
              <div className='flex flex-col items-end'>
                <p className='text-2xl font-bold'>{phoneDetails.price}</p>
                <p className='line-through'>{phoneDetails.originalPrice}</p>
                <p className='text-green-500 text-lg'>{phoneDetails.discount}</p>
              </div>
            </div>

          )
        })}
      </div>
    </>
  )
}

export default App
