import React from 'react'

const Card = (props) => {
   return (
      <div>
         <input style={{"padding": "9px 20px", "fontSize": "15px"}} type='text' onChange={(e) => props.setName(e.target.value)} />
         <p>Name state variable ki value inside card: {props.title} : {props.name}</p>
      </div>
   )
}

export default Card