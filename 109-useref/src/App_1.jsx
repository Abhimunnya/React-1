
import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const a = useRef (0)

  useEffect(()=> {

    a.current = a.current + 1
    console.log(`rendering and the value of a is ${a.current}...`)
  });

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
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App




// Great observation! You're wondering why a (the useRef value) changes 
// even though there's no button updating it, right? 
// Here's what's happening👇



// const a = useRef(0)

// useEffect(() => {
//   a.current = a.current + 1
//   console.log(`rendering and the value of a is ${a.current}...`)
// })

// => Because you did not provide a dependency array ([]) to useEffect, 
// it runs after every render.


// Whenever you click it:

// setCount updates the state → triggers a re-render.
// On each render, useEffect runs.
// Inside useEffect, a.current increases by 1.
// That’s why even without a button for a, it still changes.




// ✅ Breakdown of what's happening:

// 🔹 First Render (initial load)
// count = 0
// a.current = 0
// useEffect runs → a.current becomes 1


// 🔹 Click 1
// setCount → re-render
// useEffect runs → a.current becomes 2


// 🔹 Click 2
// Re-render → a.current = 3
// ...and so on.


// useRef persists the value across renders without causing re-renders itself.


// ✅ Summary:

// ✔ useRef values don’t need a button to change
// ✔ useEffect without dependencies runs after every render
// ✔ Clicking the count button triggers re-renders
// ✔ Each render increments a.current