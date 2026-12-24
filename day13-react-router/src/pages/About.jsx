import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router'

const About = () => {
  const navigate = useNavigate()
  return (
    <div>
      <h1>I am About </h1>
      {/* <NavLink to={'/about/nested'}>nested</NavLink> */}
      <button onClick={()=>navigate('/about')} >Back</button><br />
      <button onClick={()=>navigate('/about/nested')}>Nested show karo</button> <br />
      <Outlet/>
    </div>
  )
}

export default About
