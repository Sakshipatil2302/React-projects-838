import React, { useState } from 'react'

const Mock = () => {
    const [Count, setCount] = useState(0)

    const handleCount = () => {
        setCount(Count + 1)
    }

    return (
        <div>
            <center>
                <h1>Mock</h1>
                <h2>{Count}</h2>
                <button onClick={handleCount}>Increment</button>
            </center>
        </div>
    )
}

export default Mock