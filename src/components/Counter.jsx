import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';
function Counter() {
  const [count, setCount] = useState(0);
  function incrementCount() {
    setCount(prev => prev + 1);
  }
  function decrementCount() {
    setCount(prev => prev - 1);
  }
  return (
    <div>
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>
      <button onClick={incrementCount} >
        Increment
      </button>
      <button onClick={decrementCount}>
        Decrement
      </button>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginLeft: '20px' }}>Go to Home</Link>
    </div>
  )
}

export default Counter