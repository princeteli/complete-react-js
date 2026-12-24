import React, { useState } from 'react'

const Register = ({  setUsers }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        image: "",
        password: ""

    })



    const handleChange = (e) => {
        let { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setUsers((prev) => [...prev, formData])
        setFormData({
            name: "",
            email: "",
            image: "",
            password: ""
        })
    }


    return (
        <div className='bg-gray-400 h-100% flex flex-col items-center justify-between p-3 rounded-lg border-1 border-black' >
            <h1 className='text-white text-xl'>Register</h1>

            <form onSubmit={handleSubmit} className='flex flex-col gap-5 '>
                <input required value={formData.name} onChange={handleChange} name='name' className='m-2 border-1 border-gray-500 p-2 rounded-lg' type="text" placeholder='Full Name ' />
                <input required value={formData.email} onChange={handleChange} name='email' className='m-2 border-1 border-gray-500 p-2 rounded-lg' type="email" placeholder='Email' />
                <input required value={formData.image} onChange={handleChange} name='image' className='m-2 border-1 border-gray-500 p-2 rounded-lg' type="url" placeholder='Image' />
                <input required value={formData.password} onChange={handleChange} name='password' className='m-2 border-1 border-gray-500 p-2 rounded-lg ' type="password" placeholder='Password' />

                <button className='bg-blue-500 m-2 p-2 rounded-lg text-white text-lg'>Register</button>
            </form>

            <p className='text-gray-600 text-sm' >Already Account hai to <span  className='cursor-pointer text-blue-500 text-md font-bold'>LogIn Account</span></p>
        </div>
    )
}

export default Register
