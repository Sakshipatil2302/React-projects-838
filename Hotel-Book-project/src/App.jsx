import React, { useState } from "react";
import Bookingform from "./Components/Bookingform";
import Bookingdetails from "./Components/Bookingdetails";

const App = ({ rdp }) => {
  const [temp, setTemp] = useState([]);
  const receive = (msg) => {
    setTemp([...temp, msg]);
  };
  const recieveDeleteId = (id) => {
    const updatedList = temp.filter((item) => item.Bookingid !== id);
    setTemp(updatedList);
  };
  return (
    <div>
      <center>
        <Bookingform prop={receive} />
        <Bookingdetails dd={temp} deleteId={recieveDeleteId} />
      </center>
    </div>
  );
};

export default App;
