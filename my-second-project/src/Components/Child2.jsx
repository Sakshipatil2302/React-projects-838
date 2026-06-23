import React from 'react'

const Child2 = ({ sendtochild2 }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <center>
        <table border="2">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Btechmarks</th>
            <th>CompanyName</th>
          </tr>
        </thead>

        <tbody>
          {sendtochild2.map((s, index) => (
            <tr key={index}>
              <td>{s.Id}</td>
              <td>{s.Name}</td>
              <td>{s.Btechmarks}</td>
              <td>{s.CompanyName}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </center>
    </div>
  )
}

export default Child2