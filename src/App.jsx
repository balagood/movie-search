import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Movie from './components/Movie'
import MovieDescription from './components/MovieDescription'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <Routes>
      <Route path='/' element={<Movie />} />
      <Route path='/movie/:id' element={<MovieDescription />} /> 
    </Routes>
      
    </>
  )
}

export default App
