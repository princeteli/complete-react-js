import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className='bg-gray-500 text-white p-3 flex items-center justify-between mb-10'>
      <h1>Logo</h1>
      <div className='flex items-center justify-between gap-5 cursor-pointer'>
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/about'}>About</NavLink>
        <NavLink to={'/products'}>Products</NavLink>
      </div>
      <button>LogIn</button>
    </div>
  )
}

export default Navbar
