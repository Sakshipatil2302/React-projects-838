import React from 'react'

const Task4 = (props) => {
  return (
    <div>
      <center>
        <div
          style={{
            border: '2px solid black',
            width: '300px',
            padding: '20px',
            borderRadius: '10px',
            marginTop: '20px',
            boxShadow: '0px 0px 10px gray'
          }}
        >
          <h2>User Profile</h2>

          <h3>Name : {props.User.Name}</h3>
          <h3>Age : {props.User.Age}</h3>
          <h3>City : {props.User.City}</h3>
        </div>
      </center>
    </div>
  )
}

export default Task4