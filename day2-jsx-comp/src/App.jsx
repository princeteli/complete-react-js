import React from 'react'
import About from './About'


function App() {

  //   //  ye code working hai but isme humne JSX ka use nahi kiya hai, humne React.createElement ka use kiya hai
  // const h1 = React.createElement('h1', null, 'Hello bhai World')
  // const h2 = React.createElement('h2', null, 'Hello bhai World 2')
  // const div = React.createElement('div', null, [h1, h2])
  //   return div

  //  ye code working hai aur isme humne JSX ka use kiya hai, humne React.createElement ka use nahi kiya hai
  return <div>
    <h1>Hello bhai World</h1>
    <h2>Hello bhai World 2</h2>
    {/* {About("prince")} */}

    <About name="prince"  >
      {/* yesecomponents me element paas hota hai */}
      <h1>hey bhai</h1>
    </About>
  </div>

  // behand the seen dono Bebal ka hai use  ho raha hai 
  // <div>                                
  //   <h1>Hello bhai World</h1>     -->      this convert into React.createElement('h1', null, 'Hello bhai World')
  //   <h2>Hello bhai World 2</h2>      --->    this convert into React.createElement('h2', null, 'Hello bhai World 2')
  // </div>                             -->     this convert into React.createElement('div', null, [h1, h2])
}

export default App