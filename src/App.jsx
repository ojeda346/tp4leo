import { Routes, Route } from "react-router-dom"
import Inicio from "./Inicio"
import Personaje from "./components/Personaje"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/personaje/:url" element={<Personaje />} />
    </Routes>
  )
}

export default App
