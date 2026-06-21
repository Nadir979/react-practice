import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Home from '../pages/Home'

const Navbar = () => {

   const navigate = useNavigate();

   const handleClick = () => {
      navigate('/about')
   }

   return (
      <>

         <div className='bg-[lightseagreen] flex gap-5'>
            <NavLink to='/' className={({ isActive }) => isActive ? 'text-red-500' : ''}>Home</NavLink>
            <NavLink to='/about' className={({isActive})=> isActive ? 'text-red-500' : ''}>About</NavLink>
            <Link to='/contact'>Contact</Link>
            <Link to='/help'>Help</Link>
            {/* <Link to='/contact/:cid'>Detailcontact</Link> */}
         </div>

         <button onClick={handleClick}>
            Navigate to about
         </button>
      </>
   )
}

export default Navbar