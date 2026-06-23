import React, { useState } from 'react'
import EnquiryForm from './Component/EnquiryForm'
import EnquiryRecieved from './Component/EnquiryRecieved'
import Mock from './Mock'

const App = () => {
  const [temp,setTemp]=useState([])
  const rquiry =(msg)=>
  {
     setTemp([...temp, msg]);

  }
  return (
    <div>
      <center>
    
      {/* <EnquiryForm prop={rquiry}/> */}
      ---------------------------------------------------------------------
      <br></br><br></br> <br></br><br></br>
      {/* <EnquiryRecieved dd={temp}/> */}
      <Mock />
      </center>
    </div>
  )
}

export default App
