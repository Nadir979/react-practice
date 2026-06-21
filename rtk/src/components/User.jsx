import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUser } from '../store/features/user/userSlice';

const User = () => {

   const {users, error} = useSelector(state => state.user)
   console.log(users, error)
   
   const dispatch = useDispatch();

   useEffect(()=>{
      
   },[])

   return (
      <div>User</div>
   )
}

export default User