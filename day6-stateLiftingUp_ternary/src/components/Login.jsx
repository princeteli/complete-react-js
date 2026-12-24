import React from 'react'

const Login = () => {

    

    return (
        <div className='bg-gray-400 w-100% flex flex-col items-center justify-between p-3 rounded-lg border-1 border-black' >
            <h1 className='text-white text-xl'>LogIn</h1>
            <form  className='flex flex-col gap-5 '>
                <input  required name='email' className='m-2 border-1 border-gray-500 p-2 rounded-lg' type="text" placeholder='Email' />
                <input  required name='password' className='m-2 border-1 border-gray-500 p-2 rounded-lg ' type="password" placeholder='Password' />
                <button className='bg-blue-500 m-2 p-2 rounded-lg text-white text-lg'>Log In</button>
            </form>
            <p className='text-gray-600 text-sm' >Account nhi hai to <span onClick={() => setToggle(prev => !prev)} className='cursor-pointer text-blue-500 text-md font-bold'>Register Account</span></p>
        </div>
    )
}

export default Login
