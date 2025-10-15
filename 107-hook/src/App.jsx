import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function Hello() {
  const [count, setCount] = useState(100)

  return (
    <>
      <div> The count is {count}</div>
      <button onClick={()=>{setCount(count-1)}}
        >update</button>
    </>
  )
}

export default Hello
