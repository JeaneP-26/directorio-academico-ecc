import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'
import ListaTextos from '../molecules/ListaTextos.jsx'

function SeccionAreas({ perfil, guardar, agregar, borrar, guardando, error, mostrarError, exito }) {
  const [areas, setAreas] = useState([])
  const [area, setArea] = useState(perfil.area_id === null ? "" : String(perfil.area_id))
  const [subareas, setSubareas] = useState(perfil.subareas)
  const [palabras, setPalabras] = useState(perfil.palabras_clave)
  const [bloque, setBloque] = useState("areas")

  useEffect(() => {
    fetch(API + "/areas/")
      .then((respuesta) => respuesta.json())
      .then((data) => setAreas(data))
      .catch((error) => {
        console.error(error)
        mostrarError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }, [])

  function enviar(evento) {
    evento.preventDefault()
    setBloque("areas")

    guardar({
      area_id: area === "" ? null : Number(area),
      subareas: subareas.trim(),
      palabras_clave: palabras.trim(),
    })
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-borde bg-white p-6">
      <form className="flex flex-col gap-6" onSubmit={enviar} noValidate>
        <h2 className="text-xl font-bold">Áreas de conocimiento</h2>

        <div className="flex flex-col gap-1">
          <label htmlFor="area">Área principal</label>
          <select
            id="area"
            className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
            value={area}
            onChange={(evento) => setArea(evento.target.value)}
          >
            <option value="">Elige tu área</option>
            {areas.map((opcion) => (
              <option key={opcion.id} value={opcion.id}>{opcion.nombre}</option>
            ))}
          </select>
        </div>

        <Campo etiqueta="Subáreas" id="subareas" type="text" valor={subareas} cambiar={setSubareas} ayuda="Sepáralas con comas" />

        <div className="flex flex-col gap-1">
          <label htmlFor="palabras">Palabras clave</label>
          <textarea
            id="palabras"
            rows="3"
            className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
            value={palabras}
            onChange={(evento) => setPalabras(evento.target.value)}
            aria-describedby="palabras-ayuda"
          ></textarea>
          <p id="palabras-ayuda" className="text-sm text-texto-suave">Sepáralas con comas</p>
        </div>

        <Avisos error={bloque === "areas" ? error : ""} exito={bloque === "areas" ? exito : ""} />

        <Boton texto={guardando && bloque === "areas" ? "Guardando..." : "Guardar cambios"} tipo="primario" type="submit" disabled={guardando} />
      </form>

      <ListaTextos
        titulo="Líneas de investigación"
        etiqueta="Nueva línea de investigación"
        ruta="lineas"
        lista={perfil.lineas}
        agregar={agregar}
        borrar={borrar}
        guardando={guardando}
        error={bloque === "lineas" ? error : ""}
        mostrarError={mostrarError}
        exito={bloque === "lineas" ? exito : ""}
        activar={setBloque}
      />

      <ListaTextos
        titulo="Competencias y certificaciones"
        etiqueta="Nueva competencia o certificación"
        ruta="competencias"
        lista={perfil.competencias}
        agregar={agregar}
        borrar={borrar}
        guardando={guardando}
        error={bloque === "competencias" ? error : ""}
        mostrarError={mostrarError}
        exito={bloque === "competencias" ? exito : ""}
        activar={setBloque}
      />
    </section>
  )
}

export default SeccionAreas
