import React, { useState } from 'react'
import App from './App';

const Yy = ({senddata}) => {
    const[Aa,setAa]=useState('')
    const handlebutton=()=>
    {
      senddata(Aa);
    }
  return (
    <div>
      <input type='text' value={Aa} placeholder='enter the name' onChange={(e)=>setAa(e.target.value)}>
      </input>
      <br>
      </br>
      <br>
      </br>
      <button onClick={handlebutton}>Send </button>
     
    
    </div>
  )
}

export default Yy
