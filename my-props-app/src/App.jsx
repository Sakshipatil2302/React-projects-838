import React, { useState } from 'react'
import Sum from './Componets/Sum'
import Multiply from './Componets/Multiply'
import SumP from './Componets/SumP'
import Power from './Componets/Power'
import Substraction from './Componets/Substraction'
import Div from './Componets/Div'
import Floor from './Componets/Floor'
import Employee from './Componets/Employee'
import Childtoparent from './Componets/Childtoparent'
import Yy from './Componets/Yy.jsX'
import Xx from './Componets/Xx.jsx'

const App = () => {

let [jj , setJj] = useState("")

const receivefromy =(v)=>
  {
    setJj(v);
  }
  const [Num1,setNum1]=useState(0)
  const [Num2,setNum2]=useState(0)
  // const [Mul,setMul]=useState(0)
  // const [Div,setDiv]=useState(0)
  // const [Sub,setSub]=useState(0)
const receivedata=(x)=>{
  console.log(x)
}
  
  const [Emp,setEmp]=useState({id:'',Name :'',Salary:''})
  const [Allemp ,setAllemp]=useState([])
  const handleChange=(e) =>
  { let {name,value}=e.target
    setEmp({...Emp,[name]:value})
  }

  const handleSubmit=(e)=>
  {
    e.preventDefault();
    setAllemp([...Allemp,Emp])
    setEmp ({id:'',Name :'',Salary:''})
  }
  return (
    <div>
      <center>
        <h1>
          Calculator
        </h1>
        <h2>
          Num1 :<input type='number' onChange={(e)=>setNum1(Number(e.target.value))}></input>
        </h2>
         <h2>
          Num2 :<input type='number' onChange={(e)=>setNum2(Number(e.target.value))}></input>
        </h2>
    --------------------------------------------------------------------------
        
        <br></br>
        <br></br>
       
    

      <Sum a={Num1} b={Num2}/>
      <Multiply a={Num1} b={Num2}/>
      <SumP x={Num1} y={Num2}/>
      <Power a={Num1} b={Num2}/>
      <Substraction x={Num1} y={Num2}/>
      <Div x={Num1} y={Num2}/>
      <Floor a={Num1} b={Num2}/>
      --------------------------------------------------------------------------------------------------
 
 <h1>Employee Data</h1>
 <form onSubmit={handleSubmit}>
          ID : <input type='number' name ='id'onChange={handleChange} placeholder='Enter the employee id'    required></input><br></br> <br></br>
          Name : <input type='text' name='Name'onChange={handleChange} placeholder='Enter the employee Name'    required></input><br></br> <br></br>
          Salary : <input type='number' name='Salary'onChange={handleChange} placeholder='Enter the employee salary'    required></input><br></br> <br></br>
        <button>Add Employee</button>
        </form>

      <Employee Allemp={Allemp}/>
      
      

      -----------------------------------
<Childtoparent senddata={receivedata}/>
<Xx dd={jj}/>
<Yy sendtoApp={receivefromy}/>
</center>
    </div>
  )
}
    
export default App
