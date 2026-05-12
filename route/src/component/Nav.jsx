import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav() {
  return (
   <div className='flex justify-center gap-10 p-5'>
    <NavLink className={(e)=>(e.isActive? "text-red-400":"text-yellow-500")} to = "/"> Home</NavLink>
    <NavLink className={(e)=>(e.isActive? "text-red-400":"text-yellow-500")} to = "/product"> Product</NavLink>
    <NavLink className={(e)=>(e.isActive? "text-red-400":"text-yellow-500")} to = "/service"> Service</NavLink>
    <NavLink className={(e)=>(e.isActive? "text-red-400":"text-yellow-500")} to = "/about"> About</NavLink>
   </div>
  )
}

export default Nav