import { useState } from 'react'
import Menu from './components/Menu/Menu.jsx'
import './App.css'
import MainLayout from './components/MainLayout/MainLayout.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Menu />
      <MainLayout />
    </>
  )
}

export default App
