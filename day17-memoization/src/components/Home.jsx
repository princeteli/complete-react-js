import React from 'react'

const Home = React.memo(({user, greet}) => {
    console.log("Home rendering...")
    greet()
  return (
    <div>
      <h1>Home this side </h1>
    </div>
  )
}) 

export default React.memo(Home,(prevProps, nextProps) => {
    return prevProps.name === nextProps.name;
})
