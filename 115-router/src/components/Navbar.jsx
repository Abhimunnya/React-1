
// import React from 'react'
// import { Link } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <nav>
//       <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
//         <li>
//           <Link to="/">Home</Link>
//         </li>
       
//         <li>
//           <Link to="/login">Login</Link>
//         </li>
//       </ul>
//     </nav>
//   )
// }

// export default Navbar


import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
        <li>
          {/* Example username */}
          <Link to="/user/abhimunnya">User</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

