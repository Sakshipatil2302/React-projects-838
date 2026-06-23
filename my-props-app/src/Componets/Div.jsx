import React from 'react'

const Div = (props) => {
  return (
    <center>
    <h2>
      Division = {props.y !== 0 ? props.x / props.y : "Cannot divide by zero"}
    </h2>
    </center>
  );
};

export default Div
