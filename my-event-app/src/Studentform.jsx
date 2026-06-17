import React, { useState } from "react";

const Studentform = () => {
  const [Std, setStd] = useState({
    stdRoll: "",
    stdName: "",
    stdmath: "",
    stdeng: "",
    stdsci: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStd({ ...Std, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const total =
      Number(Std.stdmath) +
      Number(Std.stdeng) +
      Number(Std.stdsci);

    const percentage = (total / 300) * 100;

    let grade = "";

    if (percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 40) grade = "C";
    else grade = "Fail";

    setResult({
      ...Std,
      total,
      percentage: percentage.toFixed(2),
      grade,
    });
  };

  const handleReset = () => {
    setStd({
      stdRoll: "",
      stdName: "",
      stdmath: "",
      stdeng: "",
      stdsci: "",
    });
    setResult(null);
  };

  return (
    <div>
      <center>
        <h1>Student Form</h1>

        <form onSubmit={handleSubmit}>
          Roll No:
          <input
            type="text"
            name="stdRoll"
            value={Std.stdRoll}
            onChange={handleChange}
            required
          />
          <br /><br />

          Name:
          <input
            type="text"
            name="stdName"
            value={Std.stdName}
            onChange={handleChange}
            required
          />
          <br /><br />

          Math:
          <input
            type="number"
            name="stdmath"
            value={Std.stdmath}
            onChange={handleChange}
            required
          />
          <br /><br />

          English:
          <input
            type="number"
            name="stdeng"
            value={Std.stdeng}
            onChange={handleChange}
            required
          />
          <br /><br />

          Science:
          <input
            type="number"
            name="stdsci"
            value={Std.stdsci}
            onChange={handleChange}
            required
          />
          <br /><br />

          <button type="submit">Add Student</button>
          &nbsp;
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </form>

        {result && (
          <div>
            <h2>Student Result</h2>
            <p>Roll No: {result.stdRoll}</p>
            <p>Name: {result.stdName}</p>
            <p>Total Marks: {result.total}</p>
            <p>Percentage: {result.percentage}%</p>
            <p>Grade: {result.grade}</p>
          </div>
        )}
      </center>
    </div>
  );
};

export default Studentform;