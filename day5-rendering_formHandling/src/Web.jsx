import React, { useState } from 'react'
import Card from './components/Card'
import Contact from './components/Contact'
import About from './components/About'


const Web = () => {

    // BRUTE FORCE FOR FORM HANDLING
    const [users, setUsers] = useState([])
    const [name, setName] = useState("")
    const [password, setPassword] = useState("")

    // BETTER FOR FORM HANDLING
    const [formData, setFormData] = useState({
        // name: "",
        // email: "",
        // password: ""
    })
    console.log(formData)

    // OPTIMIZED METHOD FOR FORM HANDLING
    const [formData2, setFormData2] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleForm = (e) => {
        // setFormData2({ ...formData2, [e.target.name]: e.target.value })
        let {name,value} = e.target
        setFormData2({ ...formData2, [name]: value })
    }


    return (
        <div className='bg-gray-600 h-screen  text-white grid grid-cols-4'>
            {/* <h1>web</h1>
      <Card/>
      <Contact/>
      <About/> */}


            {/* BRUTE FORCE FOR FORM HANDLING  */}
            {/* <div>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    type="text"
                    placeholder='Enter name' />
                <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    type="password"
                    placeholder='Enter password' />
                <button onClick={() => {
                    let newUser = { name, password }
                    users.push(newUser)
                    console.log(users)
                    setUsers(users)
                    setName("")
                    setPassword("")
                }}>Add</button>
            </div> */}

            {/* BETTER FOR FORM HANDLING */}
            {/* <div>
                  <input
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    type="text"
                    placeholder='Enter name' />
                  <input
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    type="email"
                    placeholder='Enter Email' />
                  <input
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    type="password"
                    placeholder='Enter password' />
                  <button>Add</button>
            </div> */}


            {/*  OPTIMIZED METHOD FOR FORM HANDLING */}
            <div>
                <input
                    name='name'
                    onChange={handleForm}
                    type="text"
                    placeholder='Enter name' />
                <input
                    name='email'
                    onChange={handleForm}
                    type="email"
                    placeholder='Enter Email' />
                <input
                    name='password'
                    onChange={handleForm}
                    type="password"
                    placeholder='Enter password' />
                <button>Add</button>
            </div>

        </div>
    )
}

export default Web
