import React from 'react'
import { NavLink, Outlet } from 'react-router'

const Home = () => {
  return (
    <div>
      <h1>I am Home ,=
      <NavLink to={'/'}>  back</NavLink>
      <NavLink to={'details'}>   Detial</NavLink>
      </h1>
      <Outlet/>
    </div>
  )
}

export default Home
