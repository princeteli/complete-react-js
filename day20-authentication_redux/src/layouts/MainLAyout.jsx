import React from 'react'
import { Outlet } from 'react-router'

const MainLAyout = () => {
  return (
    <div>
      <nav>Navbar</nav>
      <Outlet/>
    </div>
  )
}

export default MainLAyout
