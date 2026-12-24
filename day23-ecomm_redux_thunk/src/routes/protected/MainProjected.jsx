import React from 'react'
import { Outlet,Navigate } from 'react-router'
import { useSelector } from 'react-redux'

const MainProjected = () => {

let {isAuth,user,isLoading} = useSelector(state=>state.auth)

if(isLoading){
  return <h1>Loading...</h1>
}
if(!user){
  return <Navigate to={"/"} />
}
  return <Outlet/>
}

export default MainProjected
