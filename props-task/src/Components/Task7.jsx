import React from 'react'

const Task7 = ({ Data }) => {

  const status = Data.Age >= 18 ? "Adult" : "Minor";

  return (
    <div>
      <h2>Age Checker</h2>

      <table border="2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{Data.Name}</td>
            <td>{Data.Age}</td>
            <td>{status}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Task7