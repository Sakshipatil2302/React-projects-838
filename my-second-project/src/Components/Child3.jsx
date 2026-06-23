import React, { useState } from 'react'

const Child3 = ({ prop }) => {
  const [Data, setData] = useState({
    Id: '',
    Name: '',
    Btechmarks: '',
    CompanyName: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setData({ ...Data, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    prop(Data)
    setData({
      Id: '',
      Name: '',
      Btechmarks: '',
      CompanyName: ''
    })
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Data passing: Child3 → App → Child2</h2>

      <form onSubmit={handleSubmit}>
        <input name="Id" value={Data.Id} onChange={handleChange} placeholder="Id" /><br></br><br></br>
        <input name="Name" value={Data.Name} onChange={handleChange} placeholder="Name" /><br></br><br></br>
        <input name="Btechmarks" value={Data.Btechmarks} onChange={handleChange} placeholder="Marks" /><br></br><br></br>
        <input name="CompanyName" value={Data.CompanyName} onChange={handleChange} placeholder="Company" /><br></br><br></br>

        <button type="submit">Send</button><br>
        </br><br>
        </br>
      </form>
    </div>
  )
}

export default Child3