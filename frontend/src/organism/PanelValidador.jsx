import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Avisos from '../molecules/Avisos.jsx'
import InformacionPostulante from '../molecules/InformacionPostulante.jsx'
import TarjetaDato from '../molecules/TarjetaDato.jsx'

const filtros = [
  { valor: "", texto: "Todas" },
  { valor: "Pendiente", texto: "Pendientes" },
  { valor: "Devuelto", texto: "Devueltas" },
  { valor: "Aprobado", texto: "Aprobadas" },
  { valor: "Rechazado", texto: "Rechazadas" },
]

const colores = {
  Pendiente: "dorado",
  Devuelto: "azul",
  Aprobado: "exito",
  Rechazado: "error",
}

const avisos = {
  Aprobado: "Solicitud aprobada. El perfil ya está publicado en el directorio.",
  Devuelto: "Solicitud devuelta para corregir.",
  Rechazado: "Solicitud rechazada.",
}

const sinConexion = "No se pudo conectar con la API. ¿Está prendida?"

function PanelValidador({ usuario, cerrarSesion }) {
  const [resumen, setResumen] = useState({ Pendiente: 0, Aprobado: 0, Devuelto: 0, Rechazado: 0 })
  const [filtro, setFiltro] = useState("Pendiente")
  const [solicitudes, setSolicitudes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  const [elegida, setElegida] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [cargandoPerfil, setCargandoPerfil] = useState(false)
  const [comentario, setComentario] = useState("")
  const [guardando, setGuardando] = useState(false)
  const [errorRevision, setErrorRevision] = useState("")
  const [exito, setExito] = useState("")

  const ocupado = cargando || cargandoPerfil || guardando

  function traer(ruta, alTerminar, alFallar) {
    fetch(API + "/solicitudes/" + ruta, {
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
        if (data.detail) {
          alFallar(data.detail)
        } else {
          alTerminar(data)
        }
      })
      .catch((error) => {
        console.error(error)
        alFallar(sinConexion)
      })
  }

  function cargarResumen() {
    traer("resumen", setResumen, setError)
  }

  function cargarSolicitudes(estado) {
    setCargando(true)
    setError("")
    traer(
      "?estado=" + estado,
      (data) => {
        setSolicitudes(data)
        setCargando(false)
      },
      (texto) => {
        setSolicitudes([])
        setError(texto)
        setCargando(false)
      }
    )
  }

  function cargarPerfil(id) {
    traer(
      id,
      (data) => {
        setPerfil(data)
        setCargandoPerfil(false)
      },
      (texto) => {
        setErrorRevision(texto)
        setCargandoPerfil(false)
      }
    )
  }

  useEffect(() => {
    cargarResumen()
    cargarSolicitudes("Pendiente")
  }, [])

  useEffect(() => {
    if (elegida !== null && !cargandoPerfil && window.innerWidth < 1024) {
      document.getElementById("revision").scrollIntoView()
    }
  }, [elegida, cargandoPerfil])

  function cambiarFiltro(valor) {
    setFiltro(valor)
    cargarResumen()
    cargarSolicitudes(valor)
  }

  function elegir(id) {
    setElegida(id)
    setPerfil(null)
    setComentario("")
    setErrorRevision("")
    setExito("")
    setCargandoPerfil(true)
    cargarPerfil(id)
  }

  function decidir(estado) {
    setErrorRevision("")
    setExito("")

    if (estado !== "Aprobado" && comentario.trim() === "") {
      setErrorRevision("Escribe un comentario para el postulante")
      return
    }
    if (estado === "Rechazado" && !confirm("¿Rechazar la solicitud de " + perfil.nombres + " " + perfil.apellidos + "?")) {
      return
    }

    setGuardando(true)
    fetch(API + "/solicitudes/" + perfil.id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + usuario.token,
      },
      body: JSON.stringify({ estado: estado, comentario: comentario.trim() }),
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
          setErrorRevision(data.detail)
        } else {
          setExito(avisos[estado])
          setComentario("")
          setPerfil({ ...perfil, estado: estado })
          cargarResumen()
          cargarSolicitudes(filtro)
          cargarPerfil(perfil.id)
        }
      })
      .catch((error) => {
        console.error(error)
        setGuardando(false)
        setErrorRevision(sinConexion)
      })
  }

  function claseFiltro(valor) {
    if (valor === filtro) {
      return "border-azul bg-azul text-white"
    }
    return "border-borde bg-white text-texto hover:bg-azul-claro"
  }

  function claseSolicitud(id) {
    if (id === elegida) {
      return "border-vino bg-vino-claro"
    }
    return "border-borde bg-white hover:bg-fondo"
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Solicitudes de inscripción</h1>
        <p className="text-texto-suave">Revisa cada perfil antes de que se publique en el directorio.</p>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <TarjetaDato numero={resumen.Pendiente} texto="Pendientes de revisión" color="vino" />
        <TarjetaDato numero={resumen.Aprobado} texto="Aprobadas" color="exito" />
        <TarjetaDato numero={resumen.Devuelto} texto="Devueltas para corregir" color="azul" />
        <TarjetaDato numero={resumen.Rechazado} texto="Rechazadas" color="error" />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:max-w-[760px]" role="group" aria-label="Filtrar por estado">
        {filtros.map((opcion) => (
          <button
            key={opcion.texto}
            type="button"
            className={"cursor-pointer rounded-full border px-4 py-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul disabled:cursor-not-allowed " + claseFiltro(opcion.valor)}
            aria-pressed={opcion.valor === filtro}
            onClick={() => cambiarFiltro(opcion.valor)}
            disabled={ocupado}
          >
            {opcion.texto}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <section className="flex w-full flex-col gap-4 rounded-2xl border border-borde bg-white p-6 lg:w-[400px] lg:shrink-0">
          <h2 className="text-xl font-bold">Solicitudes</h2>

          {error !== "" && <Mensaje texto={error} tipo="error" />}
          {cargando && <Mensaje texto="Cargando solicitudes..." tipo="cargando" />}
          {!cargando && error === "" && solicitudes.length === 0 && (
            <p className="text-texto-suave">No hay solicitudes en este estado.</p>
          )}

          {!cargando && solicitudes.length > 0 && (
            <ul className="flex flex-col gap-3">
              {solicitudes.map((solicitud) => (
                <li key={solicitud.id}>
                  <button
                    type="button"
                    className={"flex w-full cursor-pointer flex-col items-start gap-1 rounded-lg border p-4 text-left focus-visible:outline-3 focus-visible:outline-azul disabled:cursor-not-allowed " + claseSolicitud(solicitud.id)}
                    aria-current={solicitud.id === elegida ? "true" : undefined}
                    onClick={() => elegir(solicitud.id)}
                    disabled={ocupado}
                  >
                    <span className="w-full font-bold wrap-break-word">{solicitud.nombres} {solicitud.apellidos}</span>
                    <span className="w-full wrap-break-word">{solicitud.tipo} · {solicitud.institucion}</span>
                    <time className="text-sm text-texto-suave" dateTime={solicitud.fecha}>{solicitud.fecha}</time>
                    <Etiqueta texto={solicitud.estado} color={colores[solicitud.estado]} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="revision" className="flex w-full min-w-0 flex-col gap-6 rounded-2xl border border-borde bg-white p-6 lg:flex-1">
          <h2 className="text-xl font-bold">Revisión de solicitud</h2>

          {elegida === null && <p className="text-texto-suave">Elige una solicitud para revisarla.</p>}
          {cargandoPerfil && <Mensaje texto="Cargando la solicitud..." tipo="cargando" />}

          {perfil !== null && <InformacionPostulante perfil={perfil} />}

          {perfil !== null && perfil.estado === "Pendiente" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="comentario">Observaciones para el postulante</label>
                <textarea
                  id="comentario"
                  rows="4"
                  className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
                  value={comentario}
                  onChange={(evento) => setComentario(evento.target.value)}
                  aria-describedby="comentario-ayuda"
                ></textarea>
                <p id="comentario-ayuda" className="text-sm text-texto-suave">Obligatorio para devolver o rechazar</p>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <Boton texto="Aprobar y publicar" tipo="exito" alHacerClic={() => decidir("Aprobado")} disabled={ocupado} />
                <Boton texto="Devolver para corregir" tipo="dorado" alHacerClic={() => decidir("Devuelto")} disabled={ocupado} />
                <Boton texto="Rechazar" tipo="peligro" alHacerClic={() => decidir("Rechazado")} disabled={ocupado} />
              </div>
            </div>
          )}

          {perfil !== null && perfil.estado !== "Pendiente" && <p>Esta solicitud ya fue revisada.</p>}

          <Avisos error={errorRevision} exito={exito} />
        </section>
      </div>
    </main>
  )
}

export default PanelValidador
