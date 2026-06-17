import React, { useState } from "react";

const Student = () => {
  const [Std, setStd] = useState({
    stdRoll: "",
    stdName: "",
    stdmath: "",
    stdeng: "",
    stdsci: "",
    total:''
  });

//   const [result, setResult] = useState(null);
  const [allstd, setAllstd] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStd({ ...Std, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const total = Number(Std.stdmath) + Number(Std.stdeng) + Number(Std.stdsci);
    const newstd={...Std,total:total}
    setAllstd([...allstd,newstd])

    // setResult({
    //   ...Std,
    //   total,
    // });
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
          <br />
          <br />
          Name:
          <input
            type="text"
            name="stdName"
            value={Std.stdName}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          Math:
          <input
            type="number"
            name="stdmath"
            value={Std.stdmath}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          English:
          <input
            type="number"
            name="stdeng"
            value={Std.stdeng}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          Science:
          <input
            type="number"
            name="stdsci"
            value={Std.stdsci}
            onChange={handleChange}
            required
          />
          <br />
          <br />
          <button type="submit">Add Student</button>
          &nbsp;
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </form>

        {(
          <div>
            <table border="1">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Math</th>
                  <th>English</th>
                  <th>Science</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {allstd.map((s) => (
                  <tr>
                    <td>{s.stdRoll}</td>
                    <td>{s.stdName}</td>
                    <td>{s.stdmath}</td>
                    <td>{s.stdeng}</td>
                    <td>{s.stdsci}</td>
                    <td>{s.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </center>
    </div>
  );
};

export default Student;
