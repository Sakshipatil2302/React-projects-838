import React from 'react'

const Task8 = ({ Movie }) => {

  if (!Movie) {
    return null;
  }

  const rating = Number(Movie.Rating);

  let review = "";

  if (rating >= 8) {
    review = "Excellent";
  } else if (rating >= 6) {
    review = "Good";
  } else if (rating >= 4) {
    review = "Average";
  } else {
    review = "Poor";
  }

  return (
    <div>
      <center>
        <table border='2'>
          <thead>
            <tr>
              <th>Movie</th>
              <th>Rating</th>
              <th>Review</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>{Movie.Mname}</td>
              <td>{Movie.Rating}</td>
              <td>{review}</td>
            </tr>
          </tbody>
        </table>
      </center>
    </div>
  )
}

export default Task8