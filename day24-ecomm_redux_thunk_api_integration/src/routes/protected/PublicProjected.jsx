import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicProjected = () => {
let {user,isLoading} = useSelector(state=>state.auth)

if(isLoading){
  return <h1>Loading...</h1>
}


if(user){
  return <Navigate to={"/main"} />
}

  return <Outlet/>
}

export default PublicProjected
