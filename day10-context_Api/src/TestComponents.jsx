import React from 'react'
import Comp1 from './components/Comp1'
import NestedComp from './components/NestedComp'

const TestComponents = () => {
  return (
    <div>
      <h1>hey i am test . this is All components</h1>
      <Comp1 >
        <NestedComp/>
      </Comp1>
     
    </div>
  )
}

export default TestComponents
