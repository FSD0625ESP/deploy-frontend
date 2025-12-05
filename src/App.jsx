import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     Esta es mi variable de entorno: {import.meta.env.VITE_TEST}
    </>
  )
}

export default App
