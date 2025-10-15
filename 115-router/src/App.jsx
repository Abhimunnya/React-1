


import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import User from './components/User'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar/> <Home /></>,
    },
    {
      path: "/login",
      element: <><Navbar/> <Login /> </>,
    },
    {
      path: "/user/:username",
      element: <><Navbar/> <User /> </>,
    },
  ])

  return (
    <>
      
      <RouterProvider router={router} />
    </>
  )
}

export default App







// import './App.css'
// import Navbar from './components/Navbar'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Home from './components/Home'
// import Login from './components/Login'
// import User from './components/User'

// function App() {
//   const router = createBrowserRouter([
//     {
//       path: "/",
//       element:  <Home />,
//     },
//     {
//       path: "/login",
//       element:  <Login /> ,
//     },
//     {
//       path: "/user/:username",
//       element:  <User /> ,
//     },
//   ])

//   return (
//     <>
      
//       <RouterProvider router={router}>
//         <Navbar />   ✅ Now Link is inside the router context
//       </RouterProvider>
//     </>
//   )
// }

// export default App

