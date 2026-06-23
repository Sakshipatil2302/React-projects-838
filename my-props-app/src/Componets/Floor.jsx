import React from 'react'

const Floor = ({ a, b }) => {
  return (
    <center>
      <h2>
        Floor = {b !== 0 ? Math.floor(a / b) : "Cannot divide by zero"}
      </h2>
    </center>
  );
};

export default Floor;