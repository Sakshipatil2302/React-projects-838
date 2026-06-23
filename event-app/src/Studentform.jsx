import React, { useState } from "react";

const Studentform = () => {
  const [Stu, setStu] = useState({
    sRollno: "",
    sName: "",
    sMath: "",
    sScience: "",
    sEnglish: "",
    sTotal: "",
  });
  const [Allstu, setAllstu] = useState([]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStu({ ...Stu, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const t = Number(Stu.sMath) + Number(Stu.sScience) + Number(Stu.sEnglish);
    //const news={...Stu,total:t}
    setAllstu([...Allstu, { ...Stu, sTotal: t }]);
  };
  const handleReset = () => {
    setStu({
      sRollno: "",
      sName: "",
      sMath: "",
      sScience: "",
      sEnglish: "",
      sTotal: "",
    });
  };

  return (
    <div>
      <center>
        <h1>Student Form</h1>
        <form onSubmit={handleSubmit}>
          Enter the Roll NO:
          <input
            type="number"
            value={Stu.sRollno}
            name="sRollno"
            onChange={handleChange}
            required
            placeholder="Enter Roll NO"
          ></input>
          <br></br>
          <br></br>
          Enter the Name:
          <input
            type="text"
            value={Stu.sName}
            name="sName"
            onChange={handleChange}
            required
            placeholder="Enter Name"
          ></input>
          <br></br>
          <br></br>
          Enter the Math marks:
          <input
            type="number"
            value={Stu.sMath}
            name="sMath"
            onChange={handleChange}
            required
            placeholder="Enter maths marks"
          ></input>
          <br></br>
          <br></br>
          Enter the Science marks:
          <input
            type="number"
            value={Stu.sScience}
            name="sScience"
            onChange={handleChange}
            required
            placeholder="Enter science marks"
          ></input>
          <br></br>
          <br></br>
          Enter the English Marks:
          <input
            type="number"
            value={Stu.sEnglish}
            name="sEnglish"
            onChange={handleChange}
            required
            placeholder="Enter english marks"
          ></input>
          <br></br>
          <br></br>
          <br />
          <br />
          <button type="submit">Add student</button>
          &nbsp; &nbsp; &nbsp; &nbsp;
          <button type="button" onClick={handleReset}>
            Reset
          </button>
          <br></br> <br></br>
        </form>

        {
          <div>
            <table border="2">
              <thead>
                <tr>
                  <th>rollno</th>
                  <th>name</th>
                  <th>math</th>
                  <th>science</th>
                  <th>english</th>
                  <th>total</th>
                </tr>
              </thead>
              <tbody>
                {Allstu.map((s) => (
                  <tr key={s.sRollno}>
                    <td>{s.sRollno}</td>
                    <td>{s.sName}</td>
                    <td>{s.sMath}</td>
                    <td>{s.sScience}</td>
                    <td>{s.sEnglish}</td>
                    <td>{s.sTotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        }
      </center>
    </div>
  );
};

export default Studentform;
