import React from "react";

const EnquiryRecieved = ({ dd}) => {
  return (
    <div>
      <center>
        <table border="2">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Qualification</th>
              <th>College</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Address</th>
            </tr>
          </thead>

          <tbody>
            {dd.map((s) => (
              <tr key={s.Id}>
                <td>{s.Id}</td>
                <td>{s.Name}</td>
                <td>{s.Qual}</td>
                <td>{s.College}</td>
                <td>{s.Email}</td>
                <td>{s.Mobile}</td>
                <td>{s.Address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
};

export default EnquiryRecieved;