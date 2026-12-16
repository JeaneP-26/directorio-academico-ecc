import { useEffect, useState } from 'react'
import API from '../api.js'
import Mensaje from '../atoms/Mensaje.jsx'
import EstadoPerfil from '../molecules/EstadoPerfil.jsx'
import HistorialSolicitud from '../molecules/HistorialSolicitud.jsx'
import SeccionPersonal from './SeccionPersonal.jsx'
import SeccionFormacion from './SeccionFormacion.jsx'
import SeccionIdiomas from './SeccionIdiomas.jsx'
import SeccionAreas from './SeccionAreas.jsx'
import SeccionProduccion from './SeccionProduccion.jsx'
import SeccionRedes from './SeccionRedes.jsx'
import { secciones, revisarSecciones } from '../secciones.js'

function MiPerfil({ usuario, cerrarSesion, actualizarNombre }) {
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")
  const [seccion, setSeccion] = useState("personal")
  const [guardando, setGuardando] = useState(false)
  const [errorGuardar, setErrorGuardar] = useState("")
  const [exito, setExito] = useState("")

  function cargar() {
    setError("")
    fetch(API + "/perfiles/mio", {
      headers: { Authorization: "Bearer " + usuario.token },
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
        setCargando(false)
        if (data.detail) {
          setError(data.detail)
        } else {
          setPerfil(data)
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  useEffect(() => {
    cargar()
  }, [])

  function mostrarError(texto) {
    setExito("")
    setErrorGuardar(texto)
  }

  function cambiarSeccion(id) {
    setSeccion(id)
    setExito("")
    setErrorGuardar("")
  }

  function mandar(metodo, ruta, datos, texto, alTerminar) {
    setExito("")
    setErrorGuardar("")
    setGuardando(true)
    fetch(API + "/perfiles/mio" + ruta, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + usuario.token,
      },
      body: datos === null ? null : JSON.stringify(datos),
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
          setErrorGuardar(data.detail)
        } else {
          setExito(texto)
          alTerminar(data)
          cargar()
        }
      })
      .catch((error) => {
        console.error(error)
        setGuardando(false)
        setErrorGuardar("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  function guardar(cambios) {
    const datos = {
      nombres: perfil.nombres,
      apellidos: perfil.apellidos,
      foto: perfil.foto,
      pais: perfil.pais,
      ciudad: perfil.ciudad,
      institucion: perfil.institucion,
      cargo: perfil.cargo,
      tipo: perfil.tipo,
      biografia: perfil.biografia,
      area_id: perfil.area_id,
      subareas: perfil.subareas,
      palabras_clave: perfil.palabras_clave,
      orcid: perfil.orcid,
      scholar: perfil.scholar,
      scopus: perfil.scopus,
      researchgate: perfil.researchgate,
      linkedin: perfil.linkedin,
      ...cambios,
    }
    mandar("PUT", "", datos, "Cambios guardados", (data) => {
      setPerfil(data)
      actualizarNombre(data.nombres, data.apellidos)
    })
  }

  function agregar(ruta, datos, limpiar) {
    mandar("POST", "/" + ruta, datos, "Agregado correctamente", limpiar)
  }

  function borrar(ruta, id) {
    mandar("DELETE", "/" + ruta + "/" + id, null, "Eliminado correctamente", () => {})
  }

  function claseSeccion(id) {
    if (id === seccion) {
      return "bg-vino-claro font-bold text-vino"
    }
    return "text-texto hover:bg-fondo"
  }

  let contenido = null

  if (perfil !== null) {
    const completas = revisarSecciones(perfil)

    let formulario = <SeccionPersonal perfil={perfil} guardar={guardar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    if (seccion === "formacion") {
      formulario = <SeccionFormacion perfil={perfil} agregar={agregar} borrar={borrar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    }
    if (seccion === "idiomas") {
      formulario = <SeccionIdiomas perfil={perfil} agregar={agregar} borrar={borrar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    }
    if (seccion === "areas") {
      formulario = <SeccionAreas perfil={perfil} guardar={guardar} agregar={agregar} borrar={borrar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    }
    if (seccion === "produccion") {
      formulario = <SeccionProduccion perfil={perfil} agregar={agregar} borrar={borrar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    }
    if (seccion === "redes") {
      formulario = <SeccionRedes perfil={perfil} guardar={guardar} guardando={guardando} error={errorGuardar} mostrarError={mostrarError} exito={exito} />
    }

    contenido = (
      <>
        <EstadoPerfil perfil={perfil} usuario={usuario} cargar={cargar} cerrarSesion={cerrarSesion} />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <nav className="hidden w-[300px] shrink-0 rounded-2xl border border-borde bg-white p-4 lg:block" aria-label="Secciones del perfil">
            <ul className="flex flex-col gap-1">
              {secciones.map((opcion) => (
                <li key={opcion.id}>
                  <button
                    type="button"
                    className={"flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-4 py-3 text-left focus-visible:outline-3 focus-visible:outline-azul " + claseSeccion(opcion.id)}
                    aria-current={opcion.id === seccion ? "true" : undefined}
                    onClick={() => cambiarSeccion(opcion.id)}
                  >
                    {opcion.nombre}
                    {completas[opcion.id] ? (
                      <span className="font-bold text-exito">
                        <span aria-hidden="true">✓</span>
                        <span className="sr-only">Completa</span>
                      </span>
                    ) : (
                      <span className="text-sm font-normal text-texto-suave">Pendiente</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-1 lg:hidden">
            <label htmlFor="seccion">Sección</label>
            <select
              id="seccion"
              className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
              value={seccion}
              onChange={(evento) => cambiarSeccion(evento.target.value)}
            >
              {secciones.map((opcion) => (
                <option key={opcion.id} value={opcion.id}>{opcion.nombre}</option>
              ))}
            </select>
          </div>

          <div className="min-w-0 lg:flex-1">{formulario}</div>
        </div>

        <HistorialSolicitud historial={perfil.historial} />
      </>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Mi perfil académico</h1>
        <p className="text-texto-suave">Mantén tu información al día para que otros puedan encontrarte.</p>
      </header>

      {error !== "" && <Mensaje texto={error} tipo="error" />}
      {cargando && <Mensaje texto="Cargando tu perfil..." tipo="cargando" />}
      {contenido}
    </main>
  )
}

export default MiPerfil
