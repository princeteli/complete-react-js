import React, { useState } from 'react'

const Counter = () => {
    console.log("Counter is rendering........")
    let [count, setCount] = useState(0)
    return (
        <div className='bg-black text-white'>
            <h1>Count is {count} </h1>
            <button onClick={() => {
                // // ye code serf ek baar chalega isse Automatic Batching bolte hai 
                // setCount(count + 1)
                // setCount(count + 1)
                // setCount(count + 1)

                // // but set Count par count ki value 3 se change karni hai to 
                // // first method 
                // setCount(count +3)

                // // agar count ki value 3 baar set count chalake change karni hai to use previous (current value)
                // // set count (yani set functions) me ek or function de sakti hai 
                // setCount((prev)=>{
                //     return prev +1
                // })
                //  // short me 
                setCount(prev=>prev+1)
                setCount(prev=>prev+1)
                setCount(prev=>prev+1)
                // // ab st count App ko ek bar render karega but count ki value 3 baar incress hogi


            }}>Increment</button>
        </div>
    )
}

export default Counter
