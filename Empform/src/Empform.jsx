import React, { useState } from 'react';

const Empform = () => {

    const [emp, setEmp] = useState({
        empname: '',
        role: '',
        salary: ''
    });

    const handleName = (e) => {
        setEmp({ ...emp, empname: e.target.value });
    };

    const handleRole = (e) => {
        setEmp({ ...emp, role: e.target.value });
    };

    const handleSalary = (e) => {
        setEmp({ ...emp, salary: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(emp);
        alert("Employee Added Successfully");
    };

    return (
        <div>
            <center>
                <h1>Employee Form</h1>

                <form onSubmit={handleSubmit}>
                    Enter Employee Name :
                    <input
                        type="text"
                        onChange={handleName}
                        required
                    />
                    <br /><br />

                    Enter Role :
                    <input
                        type="text"
                        onChange={handleRole}
                        required
                    />
                    <br /><br />

                    Enter Salary :
                    <input
                        type="text"
                        onChange={handleSalary}
                        required
                    />
                    <br /><br />

                    <button type="submit">
                        Add Employee
                    </button>
                </form>
            </center>
        </div>
    );
};

export default Empform;