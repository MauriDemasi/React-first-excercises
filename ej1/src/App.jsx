import './App.css'
import { Saludo } from './Components/Saludo'

function App() {
  return (
    <>
      <div>
        <Saludo nombre="Juan" />
        <Saludo nombre="María" />
        <Saludo nombre="Pedro" />
      </div>
    </>
  )
}

export default App

