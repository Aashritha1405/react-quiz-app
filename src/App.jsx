import { useState } from 'react'

import viteLogo from '/vite.svg'
import './App.css'
import Quiz from './Components/Quiz/Quiz.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Quiz/>
    </>
  )
}

export default App
