import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'

const sinConexion = "No se pudo conectar con la API. ¿Está prendida?"

function AdminAreas({ usuario, cerrarSesion }) {
  const [areas, setAreas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorLista, setErrorLista] = useState("")

  const [nombre, setNombre] = useState("")
  const [editando, setEditando] = useState(null)
  const [nombreEditado, setNombreEditado] = useState("")

  const [guardando, setGuardando] = useState(false)
  const [lugar, setLugar] = useState("formulario")
  const [error, setError] = useState("")
  const [exito, setExito] = useState("")

  function cargar() {
    setErrorLista("")
    fetch(API + "/areas/")
      .then((respuesta) => respuesta.json())
      .then((data) => {
        setCargando(false)
        if (data.detail) {
          setErrorLista(data.detail)
        } else {
          setAreas(data)
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setErrorLista(sinConexion)
      })
  }

  useEffect(() => {
    cargar()
  }, [])

  function mandar(metodo, ruta, datos, texto, alTerminar) {
    setError("")
    setExito("")
    setGuardando(true)
    fetch(API + "/areas/" + ruta, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + usuario.token,
      },
      body: datos === null ? undefined : JSON.stringify(datos),
    })
      .then((respuesta) => {
        if (respuesta.status === 401) {
          cerrarSesion()
          return null
        }
        return respuesta.json()
      })
      .then((data) => {
        if (data === null) {
          return
        }
        setGuardando(false)
        if (data.detail) {
          setError(data.detail)
        } else {
          setExito(texto)
          alTerminar()
          cargar()
        }
      })
      .catch((error) => {
        console.error(error)
        setGuardando(false)
        setError(sinConexion)
      })
  }

  function agregar(evento) {
    evento.preventDefault()
    setLugar("formulario")
    setExito("")
    if (nombre.trim() === "") {
      setError("Escribe el nombre del área")
      return
    }
    mandar("POST", "", { nombre: nombre.trim() }, "Área agregada: " + nombre.trim(), () => setNombre(""))
  }

  function empezarEdicion(area) {
    setError("")
    setExito("")
    setEditando(area.id)
    setNombreEditado(area.nombre)
  }

  function cancelarEdicion() {
    setError("")
    setEditando(null)
  }

  function guardar(evento) {
    evento.preventDefault()
    setLugar("lista")
    setExito("")
    if (nombreEditado.trim() === "") {
      setError("Escribe el nombre del área")
      return
    }
    mandar("PUT", editando, { nombre: nombreEditado.trim() }, "Área actualizada: " + nombreEditado.trim(), () => setEditando(null))
  }

  function eliminar(area) {
    if (!confirm("¿Eliminar el área " + area.nombre + "?")) {
      return
    }
    setLugar("lista")
    mandar("DELETE", area.id, null, "Área eliminada: " + area.nombre, () => {})
  }

  return (
    <>
      <section className="rounded-2xl border border-borde bg-white p-6">
        <form className="flex flex-col gap-4" onSubmit={agregar} noValidate>
          <h2 className="text-xl font-bold">Nueva área</h2>
          <Campo etiqueta="Nombre del área" id="nombre-area" type="text" valor={nombre} cambiar={setNombre} autoComplete="off" />
          {lugar === "formulario" && <Avisos error={error} exito={exito} />}
          <Boton texto="Agregar" tipo="primario" type="submit" disabled={guardando} />
        </form>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
        <h2 className="text-xl font-bold">Áreas registradas</h2>

        {lugar === "lista" && <Avisos error={error} exito={exito} />}
        {errorLista !== "" && <Mensaje texto={errorLista} tipo="error" />}
        {cargando && <Mensaje texto="Cargando áreas..." tipo="cargando" />}

        {!cargando && errorLista === "" && areas.length === 0 && (
          <p className="text-texto-suave">Todavía no hay áreas registradas.</p>
        )}

        <ul className="flex flex-col">
          {areas.map((area) => (
            <li key={area.id} className="border-b border-borde py-3 last:border-b-0">
              {editando === area.id ? (
                <form className="flex flex-col gap-3 md:flex-row md:items-center" onSubmit={guardar} noValidate>
                  <label htmlFor="nombre-editado" className="sr-only">Nuevo nombre de {area.nombre}</label>
                  <input
                    id="nombre-editado"
                    type="text"
                    className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
                    value={nombreEditado}
                    onChange={(evento) => setNombreEditado(evento.target.value)}
                    autoComplete="off"
                    autoFocus
                  />
                  <div className="grid shrink-0 grid-cols-2 gap-2">
                    <Boton texto="Guardar" tipo="primario" type="submit" disabled={guardando} />
                    <Boton texto="Cancelar" tipo="secundario" alHacerClic={cancelarEdicion} disabled={guardando} />
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <span className="min-w-0 wrap-break-word">{area.nombre}</span>
                  <div className="grid shrink-0 grid-cols-2 gap-2">
                    <Boton texto="Editar" tipo="secundario" alHacerClic={() => empezarEdicion(area)} disabled={guardando} descripcion={"Editar " + area.nombre} />
                    <Boton texto="Eliminar" tipo="peligro" alHacerClic={() => eliminar(area)} disabled={guardando} descripcion={"Eliminar " + area.nombre} />
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default AdminAreas
