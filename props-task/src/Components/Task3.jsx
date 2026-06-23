import React from 'react'

const Task3 = (props) => {
  return (
    <div>
      <center>
        <h1>Product Information</h1>
        <h2>Product Name :{props.Pro.Pname}</h2>
        <h2>Product Price : {props.Pro.Pprice}</h2>
      </center>
    </div>
  )
}

export default Task3
