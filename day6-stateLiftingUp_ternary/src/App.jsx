import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import UsersCards from './components/UsersCards'

const App = () => {
  const [users, setUsers] = useState([])
  console.log(users)

  return (
    <div className='bg-gray-300 h-screen'>
      <Register  setUsers={setUsers}/>
      <div className='flex '>
        {users.map((user, idx) => (
          <UsersCards user={user} key={idx} />
        ))}
      </div>
    </div>
  )
}

export default App
