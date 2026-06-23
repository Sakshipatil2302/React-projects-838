import React from 'react'

const Childtoparent = ({senddata}) => {
    //senddata("hello form the child")
    // function sendnew()
    // {
    //     return ("hello mannuallly")
    // }
  return (
    <div>
      <center>
        <button onClick={()=>senddata('hello form child to parenet')}> Add to parent</button>
      </center>
    </div>
  )
}

export default Childtoparent
