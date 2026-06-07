import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ContactForm from './Components/ContactForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2>Zadanie 14.2</h2>
      <ContactForm />
    </>
  )
}

export default App
