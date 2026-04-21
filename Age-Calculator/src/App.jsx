import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Age from './Age.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Age />
    </>
  )
}

export default App
