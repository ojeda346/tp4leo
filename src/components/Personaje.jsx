import { useParams } from "react-router-dom"

function Personaje() {
  const { url } = useParams()
  const urlN = decodeURIComponent(url)

  return (
    <div>
      <img src={urlN} alt="Personaje" />
    </div>
  )
}

export default Personaje
