import React from "react";

const Task6 = ({ students }) => {
  return (
    <div>
      <center>
        <h2>Student data</h2>
        <table border="2">
          <thead>
            <tr>
              <th>ID </th>
              <th>Name</th>
              <th>Marks </th>
            </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.marks}</td>
                </tr>
              ))}
            </tbody>
          
        </table>
      </center>
    </div>
  );
};

export default Task6;
