import React, { useState } from "react";

const Bookingdetails = ({ dd, deleteId }) => {
  const [showRoom, setShowRoom] = useState(false);

  const handleDelete = (id) => {
    deleteId(id);
  };

  return (
    <div>
      <button onClick={() => setShowRoom(!showRoom)}>
        {showRoom ? "Hide Room" : "Show Room"}
      </button>

      <center>
        <table border="2">
          <thead>
            <tr>
              <th>Bookingid</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>No_of_adults</th>
              <th>No_of_infants</th>
              <th>Totalp</th>
              <th>Room</th>
              <th>Description</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {dd.map((s) => (
              <tr key={s.Bookingid}>
                <td>{s.Bookingid}</td>
                <td>{s.Name}</td>
                <td>{s.Mobile}</td>
                <td>{s.Email}</td>
                <td>{s.No_of_adults}</td>
                <td>{s.No_of_infants}</td>
                <td>
                  {Number(s.No_of_adults) +
                    Number(s.No_of_infants)}
                </td>
                <td>{showRoom ? s.Room_No : "****"}</td>
                <td>{s.Description}</td>
                <td>
                  <button onClick={() => handleDelete(s.Bookingid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
};

export default Bookingdetails;