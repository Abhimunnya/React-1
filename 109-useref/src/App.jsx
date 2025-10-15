
// useRef is a React Hook that gives you a mutable container whose .
// current property you can read or change without causing a re-render. 

// It’s mainly used for these three purposes:

// ✅ 1. Accessing DOM elements
// ✅ 2. Storing values that don’t trigger re-render
// ✅ 3. Keeping values across renders (like instance variables)


import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const btnRef = useRef(0)


  useEffect(()=>{
    console.log(`First rendering...`)
    btnRef.current.style.backgroundColor = "red"
  },[]);



  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button ref={btnRef} onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <button onClick={()=>{btnRef.current.style.display = "none"}}> Change Me </button>
    </>
  )
}

export default App
