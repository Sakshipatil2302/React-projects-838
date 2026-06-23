import React, { useState } from 'react'

const Bookingform = ({prop}) => {
    const [BookData,setBookdata]=useState({Bookingid:'',Name:'',Mobile:'',Email:'',No_of_adults:'',No_of_infants:'',Totalp:'',Room_No:'',Description:''})
    const handleBook =(e)=>
    {
        let {name,value}=e.target
        setBookdata({...BookData,[name]:value});
    }
    const handleForm=(e)=>
    {
        e.preventDefault();
        prop(BookData)
        clear();
    }
    const clear =()=>
    {
        setBookdata({Bookingid:'',Name:'',Mobile:'',Email:'',No_of_adults:'',No_of_infants:'',Totalp:'',Room_No:'',Description:''})
    }
  return (
    <div>
       <h1>Horizon Hotel</h1>
      <center>
        <form onSubmit={handleForm}>
            Booking Id :<input type='number' name='Bookingid' value={BookData.Bookingid} required placeholder='Enter your booking id' onChange={handleBook}></input><br></br><br></br>
            Name:<input type='text' name='Name' value={BookData.Name} required placeholder='Enter your Name' onChange={handleBook}></input><br></br><br></br>
            Mobile :<input type='number' name='Mobile' value={BookData.Mobile} required placeholder='Enter your Mobile' onChange={handleBook}></input><br></br><br></br>
            Email :<input type='text' name='Email' value={BookData.Email} required placeholder='Enter your Email' onChange={handleBook}></input><br></br><br></br>
            No_of_adults :<input type='number' name='No_of_adults' value={BookData.No_of_adults} required placeholder='Enter your No_of_adults' onChange={handleBook}></input><br></br><br></br>
            No_of_infants :<input type='number' name='No_of_infants' value={BookData.No_of_infants} required placeholder='Enter your No_of_infants' onChange={handleBook}></input><br></br><br></br>
            {/* Totalp :<input type='number' name='Totalp' value={BookData.Totalp} required placeholder='Enter your Totalp' onChange={handleBook}></input><br></br><br></br> */}
            Room_No:<input type='number' name='Room_No' value={BookData.Room_No} required placeholder='Enter your Room_No' onChange={handleBook}></input><br></br><br></br>
            Description :<input type='text' name='Description' value={BookData.Description} required placeholder='Enter your Description' onChange={handleBook}></input><br></br><br></br>


            <button type='submit'>Send</button><br></br><br>
            </br>

        </form>
      </center>
    </div>
  )
}

export default Bookingform
