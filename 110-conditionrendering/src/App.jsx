import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const[showbtn, setshowbtn] = useState(false) // default value

  const [todos,setTodos] = useState([
    {
    title: "hey",
    desc: "i am a todo"
    },

    {
    title: "hey 2",
    desc: "i am a todo 2"
    },

    {
    title: "hey 3",
    desc: "i am a todo 3"
    }
])

  const Todo = ({todo}) => {
    return (<>
      <div className="todo"> {todo.title} </div>
      <div className="todo"> {todo.desc}</div>
    </>)
  }



  return (
    <div>

      
      {showbtn? <button> show btn is true </button>: "btn is false"}
      
{/* 
      same thing with another process => */}

      {/* {showbtn && <button>i will be shown when 2nd one is clicked </button>} */}
      <br />
      <button onClick={() => setshowbtn(!showbtn)}> Toggle show btn </button>





      {todos.map(todo=>{
        return <Todo todo={todo}/>
      })}
    </div>
   
  )
}

export default App





































//  <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>