import { NavLink } from 'react-router-dom'

const Navbar = () => {
   return (
      <div className='flex items-center gap-16 bg-gray-700 py-2'>
         <img className='w-[60px]' src='https://png.pngtree.com/png-vector/20220930/ourmid/pngtree-shopping-logo-design-for-online-store-website-png-image_6239056.png' alt='shop-image' />
         <div className='text-2xl flex gap-7'>
            <Menu to={'/'} title={'Home'} />
            <Menu to={'/products'} title={'Products'} />
         </div>
      </div>
   )
}

const Menu = ({ to, title }) => {
   return (
      <NavLink className={({isActive})=>isActive ? 'text-[tomato]' : ''} to={to} replace>{title}</NavLink>
   )
}

export default Navbar