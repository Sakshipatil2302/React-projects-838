import React from 'react'

const Employee = ({Allemp}) => {
  return (
    <div>
      <center>
        <h2>
            <table border ='2'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Salary</th>
                    </tr>
                </thead>
                <tbody>
                    {Allemp.map((s)=>(
                    <tr key={s.id}>
                        <td>{s.id}</td>
                        <td>{s.Name}</td>
                        <td>{s.Salary}</td>
                    </tr> ))}
                </tbody>
            </table>
        </h2>
      </center>
    </div>
  )
}

export default Employee
