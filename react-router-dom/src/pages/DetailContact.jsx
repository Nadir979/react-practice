import React from 'react'
import { useParams } from 'react-router-dom'

const DetailContact = () => {

   const params = useParams();


   return (
      <div className='page'>
         Detail Contact: {params.id}
      </div>
   )
}

export default DetailContact