import React from 'react'

const Task5 = ({Bmi}) => {


 const bmi=Bmi.Weight/(Bmi.Height**2)
  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }
  return (
    <div>
      <center>
        <h2>
            <table border=  '2'>
                <thead>
                    <tr>
                        <th>Weight</th>
                        <th>Height</th>
                        <th>BMI</th>
                        <th>Category</th>
                        

                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            {Bmi.Weight}
                        </td>
                          <td>
                            {Bmi.Height}
                        </td>
                        <td>{bmi}</td>
                        <td>{category}</td>
                    </tr>
                </tbody>
            </table>
        </h2>
      </center>
    </div>
  )
}

export default Task5
