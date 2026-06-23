import React from "react";

const Task10 = ({ Account }) => {

  const balance = Number(Account.Balance);

  let status = "";

  if (balance >= 1000) {
    status = "Sufficient Balance";
  } else {
    status = "Low Balance";
  }

  return (
    <div>
      <h2>Account Details</h2>

      <table border="2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Balance</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{Account.Name}</td>
            <td>{Account.Balance}</td>
            <td>{status}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Task10;