import { useState } from 'react'
import Menu from './components/Menu/Menu.jsx'
import './App.css'
import MainLayout from './components/MainLayout/MainLayout.jsx'

function App() {
  const [activeSection, setActiveSection] = useState("home");


  return (
    <>
      <Menu 
        activeSection={activeSection}
        onNavigate={setActiveSection}/>
      <MainLayout 
        activeSection={activeSection}
      />
    </>
  )
}

export default App
