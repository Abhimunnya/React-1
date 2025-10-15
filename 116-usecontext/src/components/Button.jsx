
// import React, { useContext } from 'react'
// import Component1 from './Component1'
// import { CounterContext } from '../context/context'

// const Button = () => {
//     const value = useContext(CounterContext)
//   return (
//     <div>
//       <button onClick={() => value.setCount((count) => count + 1)}
//     ><span><Component1/></span>i am a button</button>
//     </div>
//   )
// }

// export default Button



import React, { useContext } from 'react'
import Component1 from './Component1'
import { CounterContext } from '../context/context'

const Button = () => {
  const { count, setCount } = useContext(CounterContext)

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        <span><Component1 /></span> i am a button
      </button>
    </div>
  )
}

export default Button
