import { useState } from 'react'
import './App.css'
import Formulario from './Formulario.jsx'
import Bienvenida from './Bienvenida.jsx'

function App() {
 
const [nombre, setNombre] = useState("");

  return (
    <>
      <Formulario onCambio={(v) => setNombre(v)} />
      <Bienvenida nombre={nombre} />
    </>
  )
}

export default App
