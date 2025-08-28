import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

function Component() {
  const [personajes, setPersonajes] = useState([])

  useEffect(() => {
    fetch("https://dragonball-api.com/api/characters")
      .then((res) => res.json())
      .then((data) => setPersonajes(data.items))
  }, [])

  return (
    <>
      {personajes.map((personaje) => (
        <div key={personaje.id}>
          <h2>{personaje.name}</h2>
          <p>Ki: {personaje.ki}</p>
          <p>Descripción: {personaje.description}</p>
          <p>Género: {personaje.gender}</p>

          <Link to={`/personaje/${encodeURIComponent(personaje.image)}`}>
            Ver imagen
          </Link>
        </div>
      ))}
    </>
  )
}

export default Component
