import React, { use, useState } from "react";
import Task1 from "./Components/Task1";
import Task2 from "./Components/Task2";
import Task3 from "./Components/Task3";
import Task4 from "./Components/Task4";
import Task5 from "./Components/Task5";
import Task6 from "./Components/Task6";
import Task7 from "./Components/Task7";
import Task8 from "./Components/Task8";
import Task9 from "./Components/Task9";
import Task10 from "./Components/Task10";

const App = () => {
  const [Name, setName] = useState(" ");
  const [Emp, setEmp] = useState({ Id: "", Name: "", Salary: "" });
  const [Pro,setPro]=useState({Pname:'',Pprice:''})
  const [User,setUser]=useState({Name:'',Age:'',City:''})
  const [Bmi,setBmi]=useState({Weight:'',Height:''})
  const students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Priya", marks: 92 },
    { id: 3, name: "Amit", marks: 78 },
    { id: 4, name: "Neha", marks: 95 }
  ]

 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmp({ ...Emp, [name]: value });
  };


  const handleProduct=(e)=>
  {
    const {name,value}=e.target
    setPro({...Pro,[name]:value});
  }


  const handleUser=(e)=>
  {
    const{name,value}=e.target
    setUser({...User,[name]:value});
  }

const handleBmi=(e)=>{
  const {name,value}=e.target
  setBmi({...Bmi,[name]:value})
}

const [Data,setData]=useState({Age:'',Name:''})
const [Sdata,setSdata]=useState([])
const handleAge=(e)=>
{
  const {name,value}=e.target
  setData({...Data,[name]:value})
}
const handleSubmit=()=>
{
  e.preventDefault();
  setSdata({...Sdata,Data})
  setData({Age:'',Name:''})
}
const [Movie,setMovie]=useState({Mname:'',Rating:''})
const [DisplayMovie, setDisplayMovie] = useState(null);
const handlemoviebutton=(e)=>
{
  e.preventDefault();
  setDisplayMovie(Movie);


}

const handleMovie=(e)=>
{
  const{name,value}=e.target
  setMovie({...Movie,[name]:value})
}




const [Bill, setBill] = useState({
    Pname: "",
    Qty: "",
    Price: ""
  });
const [Bills, setBills] = useState([]);
const handleShop = (e) => {
    const { name, value } = e.target;

    setBill({
      ...Bill,
      [name]: value
    });
  };


const handleShopsubmit = (e) => {
    e.preventDefault();

    setBills([...Bills, Bill]);

    setBill({
      Pname: "",
      Qty: "",
      Price: ""
    });
  };


const [Account, setAccount] = useState({
    Name: "",
    Balance: ""
  });

const updateAccount = (e) => {
    const { name, value } = e.target;

    setAccount({
      ...Account,
      [name]: value
    });
  };
  return (
    <div>
      <center>
        <h1>Task 1</h1>
        Name :{" "}
        <input
          value={Name}
          type='text'
          required
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        ></input>
        <Task1 Name={Name} />
        ---------------------------------------------------------------------------------------------------------------------
        <h1> Task 2</h1>
        Id :{" "}
        <input
          type='number'
          name="Id"
          value={Emp.Id}
          required
          placeholder="Enter the employee id"
          onChange={handleChange}
        ></input>
        <br></br>
        <br></br>
        Name :{" "}
        <input
          type='text'
          name="Name"
          value={Emp.Name}
          required
          placeholder="Enter the employee Name"
          onChange={handleChange}
        ></input>
        <br></br>
        <br></br>
        Salary :{" "}
        <input
          type='number'
          name="Salary"
          value={Emp.Salary}
          required
          placeholder="Enter the employee Salary"
          onChange={handleChange}
        ></input>
        <br></br>
        <br></br>
       
        <Task2 Emp={Emp} /><br>
        </br>
        -----------------------------------------------------------------------------------------------------------------

        <h1>Task 3</h1>

       Product Name : <input type="text" name="Pname" value={Pro.Pname}required placeholder='Enter the product name'onChange={handleProduct}/><br></br><br></br>
       Product price: <input type="number" name="Pprice" value={Pro.Pprice} required placeholder ='Enter the product price'onChange={handleProduct}/>

       <Task3 Pro={Pro}/>
       -----------------------------------------------------------------------------------------------------------------------------------------
      <h2> Task 4</h2>

      Name :<input type="text" name='Name' value={User.Name} required onChange={handleUser}placeholder="Enter your name:"></input><br></br><br></br>
      Age :<input type='number' name='Age' value={User.Age} required onChange={handleUser}placeholder="Enter your Age:"></input><br></br><br></br>
      City :<input type="text" name='City' value={User.City} required onChange={handleUser}placeholder="Enter your City:"></input><br></br><br></br>
      <Task4 User={User}/>
      -------------------------------------------------------------------------
      <hr></hr>
      <h2> Task 5</h2>
      <form >
        Weight :<input type="number" name="Weight" value={Bmi.Weight} required placeholder="Wnter the weight" onChange={handleBmi}></input><br></br><br></br>
        Height :<input type="number" name="Height" value={Bmi.Height} required placeholder="Wnter the height" onChange={handleBmi}></input><br></br><br></br>
      </form>
      <Task5 Bmi={Bmi}/>
------------------------------------------------------------------------------------------------------------------------------------------------------------
      <h2> Task 6 </h2>
      <Task6 students={students}/>
      ---------------------------------------------------------------------------------------------------------------
      <h2>Task 7</h2>
      <form onSubmit={handleSubmit}>
        Age :<input type="number" required placeholder="Enter the age" onChange={handleAge} ></input><br></br><br></br>
        Name :<input type="text" required placeholder="Enter the Name" onChange={handleAge} ></input><br></br><br></br>
      </form>  
        <Task7 Data={Data}/>
----------------------------------------------------------------------------------------------------------------------------------------------------------------------
    <h2> Task 8</h2>
     <form onSubmit={handlemoviebutton}>
       Movie Name:<input type=" text" required placeholder="Enter the movie name" onChange={handleMovie} value={Movie.Mname}
      name="Mname"/><br></br><br></br>
      Movie Rating:<input type="number" required placeholder="Enter the movie rating" onChange={handleMovie} value={Movie.Rating}
      name="Rating"/><br></br><br></br>
      <button type="submit">Add movie</button>

     </form>
      <Task8 Movie={DisplayMovie}/>
      ------------------------------------------------------------------------------------------------------------------
       <h1>Task 9</h1>

        <form onSubmit={handleShopsubmit}>

          Product Name :
          <input
            type="text"
            name="Pname"
            value={Bill.Pname}
            onChange={handleShop}
            required
          />
          <br /><br />

          Quantity :
          <input
            type="number"
            name="Qty"
            value={Bill.Qty}
            onChange={handleShop}
            required
          />
          <br /><br />

          Price :
          <input
            type="number"
            name="Price"
            value={Bill.Price}
            onChange={handleShop}
            required
          />
          <br /><br />

          <button type="submit">Add Product</button>

        </form>

        <br />

     <Task9 Bills={Bills}/>------------------------------------------------------------------------------------------------------
      <h1>Task 10</h1>

        Account Holder Name :
        <input
          type="text"
          name="Name"
          value={Account.Name}
          onChange={updateAccount}
          placeholder="Enter Name"
        />
        <br /><br />

        Balance :
        <input
          type="number"
          name="Balance"
          value={Account.Balance}
          onChange={updateAccount}
          placeholder="Enter Balance"
        />
        <br /><br />

        <Task10 Account={Account}/>
      </center>
    </div>
  );
};

export default App;