import React, { useState } from 'react'
import Yy from './Yy'
import Xx from './Xx'
import Aa from './Aa'

const App = ({sendtoAa}) => {
  const [temp,setTemp]=useState()

  const receivedata =(msg)=>
  {
    setTemp(msg)
  }
  return (
    <div>
      <Xx dd={temp}/>
      <Yy senddata={receivedata}/>
      <Aa  msg={"sakshi"}/>
    </div>
  )
}

export default App
