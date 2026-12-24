import React from 'react'

const UsersCards = ({user}) => {
  return (
    <div className=''>
        <img src={user.image} alt="" />
        <h1>{user.name} </h1>
        <h1>{user.email} </h1>
       
        <button>Delete</button>
      
    </div>
  )
}

export default UsersCards
