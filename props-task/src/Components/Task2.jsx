import React from 'react'

const Task2 = (props) => {
  return (
    <div>
      <h2> Empolyee Data</h2>
      <table border='2'>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Salary</th>
            </tr>
        </thead>
        <tbody>
            
            <tr>
                <td>{props.Emp.Id}</td>
                <td>{props.Emp.Name}</td>
                <td>{props.Emp.Salary}</td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Task2
