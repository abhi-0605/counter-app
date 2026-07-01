import React from 'react'
import { useState } from 'react'
import './App.css';

function App() {

  const [count, setcount] = useState(0)
  return (
    <div className='container'>
      <h1>Counter App</h1>

      <h2>Count: {count}</h2>
      <button onClick={()=>{setcount(count+1)}} >+</button>
      <button onClick={()=>{setcount(count-1)}} >-</button>
      <button onClick={()=>{setcount(0)}} >Reset</button>
    </div>
  ) 
}

export default App
