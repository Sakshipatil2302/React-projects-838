import React from 'react'
import Child2 from './Child2'

const Child1 = ({ sendtochild1 }) => {
  return (
    <div>
      <Child2 sendtochild2={sendtochild1} />
    </div>
  )
}

export default Child1