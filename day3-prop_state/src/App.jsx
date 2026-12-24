import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'


const App = () => {
  let [count, setCount] = useState(0)
  const [flag, setFlag] = useState(true)


  return (
    <div>
      <h1>Count is - {count}</h1>

      <button onClick={() => {
        setCount(count + 1)
      }}>Increment</button>

      <button onClick={() => {
        setCount(count - 1)
      }}>Decrement</button>

      <h2>{console.log(flag)}</h2>
      <button onClick={() => setFlag(!flag)}>change</button>


    </div>
  )
}

export default App
