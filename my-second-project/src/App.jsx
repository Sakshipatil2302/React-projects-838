import React, { useState } from 'react'
import Child1 from './Components/Child1'
import Child3 from './Components/Child3'

const App = () => {
  const [temp, setTemp] = useState([])

  const receive = (msg) => {
    setTemp(prev => [...prev, msg])
  }

  return (
    <div>
      <center>
        <Child3 prop={receive} />
        <Child1 sendtochild1={temp} />
      </center>
    </div>
  )
}

export default App