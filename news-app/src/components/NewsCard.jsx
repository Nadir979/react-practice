import React from 'react'

const NewsCard = ({ details }) => {


   return (
      <div className="card bg-base-300 shadow-sm">
         <figure>
            <img
               className='w-full aspect-video object-contain'
               src={details?.urlToImage}
               alt="Shoes" />
         </figure>
         <div className="card-body">
            <h2 className="card-title line-clamp-2">{details?.tilte}</h2>
            <p className='line-clamp-3'>{details.description}</p>
            <div className="card-actions justify-end mt-4">
               <button
                  className="btn badge-outline"
                  onClick={()=>window.open(details.url)}
               >
               Read More
               </button>
            </div>
         </div>
      </div>
   )
}

export default NewsCard