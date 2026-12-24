import React from 'react'
import {Outlet} from 'react-router'
import Navbar from "../components/Navbar.jsx"


const AuthLayout = () => {
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default AuthLayout
