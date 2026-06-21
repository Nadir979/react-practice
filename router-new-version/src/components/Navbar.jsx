
import { Link, NavLink } from 'react-router-dom'


const Navbar = () => {


   return (
      <>

         <div className='bg-[lightseagreen] flex gap-5'>
            <NavLink to='/' className={({ isActive }) => isActive ? 'text-red-500' : ''}>Home</NavLink>
            <NavLink to='/about' className={({isActive})=> isActive ? 'text-red-500' : ''}>About</NavLink>
            <Link to='/contact'>Contact</Link>
            <Link to='/help'>Help</Link>
            {/* <Link to='/contact/:cid'>Detailcontact</Link> */}
         </div>


      </>
   )
}

export default Navbar