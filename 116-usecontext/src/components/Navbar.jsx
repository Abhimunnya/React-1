// import React, { useContext } from 'react'
// import Button from './Button'
// import { CounterContext } from '../context/context'

// const Navbar = () => {
//     const {count} = useContext(CounterContext)
//   return (
//     <>
//     <div>
//         Navbar   
//     </div>
//     <Button count={count}/>
//     </>
//   )
// }

// export default Navbar



import React, { useContext } from 'react'
import Button from './Button'
import { CounterContext } from '../context/context'

const Navbar = () => {
  const { count } = useContext(CounterContext) // ✅ get count from context

  return (
    <>
      <div>Navbar | Count: {count}</div>
      <Button />
    </>
  )
}

export default Navbar
