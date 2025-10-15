
import { useState , useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [first, setFirst] = useState(0)



  useEffect(() => {

    alert(" Hey welcome to my page ")
   
  }, [])

  useEffect(() => {

    alert(" count was changed ")
   
  }, [count])

  useEffect(() => {

    alert(" first was changed ")
   
  }, [first])


  

  return (
    <>
      <div> The count is {count}</div>
      <button onClick={()=>{setCount(count-1)}}
        >update</button>
    </>
  )
}

export default App


