import React, { useState } from 'react'

const EnquiryForm = ({prop}) => {
    const [Enq,setEnq]=useState({Id:'',Name:'',Qual:'',College:'',Email:'',Mobile:'',Address:''})
    const handleChange=(e)=>
    {
        let {name,value}=e.target;
        setEnq({...Enq,[name]:value});
    }   
    
    const handleSubmit = (e) => {
        e.preventDefault();
        prop(Enq);
        clear();
    }
    const clear=()=>
    {
        setEnq({Id:'',Name:'',Qual:'',College:'',Email:'',Mobile:'',Address:''})
    }
  return (
    <div>
      <center>
        <h1>EnquiryForm</h1>
        <form onSubmit={handleSubmit}>
        Id: <input type='number' value={Enq.Id} name='Id' onChange={handleChange} required placeholder='Enter your Id:'></input><br></br><br></br>
        Name: <input type='text' value={Enq.Name} name='Name' onChange={handleChange} required placeholder='Enter your Name:'></input><br></br><br></br>
        Qualification: <input type='text' value={Enq.Qual} name='Qual' onChange={handleChange} required placeholder='Enter your Qualification:'></input><br></br><br></br>
        College: <input type='text' value={Enq.College} name='College' onChange={handleChange} required placeholder='Enter your college:'></input><br></br><br></br>
        Email: <input type='text' value={Enq.Email} name='Email' onChange={handleChange} required placeholder='Enter your Email:'></input><br></br><br></br>
        Mobile: <input type='number' value={Enq.Mobile} name='Mobile' onChange={handleChange} required placeholder='Enter your Mobile:'></input><br></br><br></br>
        Address: <input type='text' value={Enq.Address} name='Address' onChange={handleChange} required placeholder='Enter your Address:'></input><br></br><br></br>
        <button type='submit' >SendQuery</button>
        </form>
      </center>
    </div>
  )
}

export default EnquiryForm
