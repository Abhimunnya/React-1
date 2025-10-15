
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import './App.css'

function App() {

  // ✅ State to store the fetched data (array of posts)
  const [cards, setCards] = useState([])

  // ✅ Function to fetch data from API
  const fetchData = async ()=>{

    // Fetching data from the given API URL
    let a = await fetch("https://jsonplaceholder.typicode.com/posts")

    // Converting the fetched data to JSON format
    let data = await a.json()

    // Storing the data in the cards state
    setCards(data)

    // Logging data in console for verification
    console.log(data)
  }

  // ✅ useEffect will run only once after the first render (because of empty dependency array [])
  useEffect(() => {
    fetchData()  // Calling the fetch function when the component loads
  }, [])
  

  return (
    <>
      {/* ✅ Navbar Component */}
      <Navbar />

      {/* ✅ Main container for all the cards */}
      <div className='container'>

        {/* Looping through the cards array and rendering each post */}
        {cards.map((cards)=>{  // For each item in the cards array
          return (
            <div key={cards.id} className="card">
              {/* Displaying title */}
              <h1>{cards.title}</h1>

              {/* Displaying body */}
              <p>{cards.body}</p>

              {/* Displaying User ID */}
              <span>By: UserId: {cards.userId}</span>
            </div>
          )
        })}

      </div>
    </>
  )
}

export default App










