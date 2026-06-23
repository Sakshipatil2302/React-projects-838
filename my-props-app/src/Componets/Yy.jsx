import React, { useState } from 'react'

const Yy = ({ sendtoApp }) => {

  const [Zz, setZz] = useState("")

  return (
    <div>
      <center>
        Enter Value :
        <input
          type='text'
          value={Zz}
          onChange={(e) => setZz(e.target.value)}
        />

        <button onClick={() => sendtoApp(Zz)}>
          Send
        </button>
      </center>
    </div>
  )
}

export default Yy