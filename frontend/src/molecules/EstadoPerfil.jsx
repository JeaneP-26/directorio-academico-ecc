import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Avisos from './Avisos.jsx'
import { secciones, revisarSecciones } from '../secciones.js'

const estados = {
  Borrador: {
    fondo: "bg-dorado-claro",
    titulo: "Tu perfil todavía no está publicado",
    texto: "Completa las secciones y envíalo a revisión.",
  },
  Pendiente: {
    fondo: "bg-azul-claro",
    titulo: "Tu perfil está en revisión",
    texto: "Un validador académico lo está revisando.",
  },
  Aprobado: {
    fondo: "bg-exito-claro",
    titulo: "Tu perfil está publicado en el directorio",
    texto: "",
  },
  Devuelto: {
    fondo: "bg-error-claro",
    titulo: "Tu perfil fue devuelto para corregir",
    texto: "",
  },
  Rechazado: {
    fondo: "bg-error-claro",
    titulo: "Tu solicitud fue rechazada",
    texto: "",
  },
}

function EstadoPerfil({ perfil, usuario, cargar, cerrarSesion }) {
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState("")
  const [exito, setExito] = useState("")

  const estado = estados[perfil.estado]
  const completas = revisarSecciones(perfil)
  const cantidad = secciones.filter((seccion) => completas[seccion.id]).length
  const porcentaje = Math.round((cantidad / secciones.length) * 100)

  let comentario = ""
  if ((perfil.estado === "Devuelto" || perfil.estado === "Rechazado") && perfil.historial.length > 0) {
    comentario = perfil.historial[perfil.historial.length - 1].comentario
  }

  const puedeEnviar = perfil.estado === "Borrador" || perfil.estado === "Devuelto"

  useEffect(() => {
    setError("")
  }, [perfil])

  function enviar() {
    if (!confirm("¿Enviar tu perfil a revisión? Un validador lo revisará antes de publicarlo.")) {
      return
    }

    setError("")
    setExito("")
    setEnviando(true)
    fetch(API + "/perfiles/mio/enviar", {
      method: "POST",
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
        setEnviando(false)
        if (data.detail) {
          setError(data.detail)
        } else {
          setExito(data.mensaje)
          cargar()
        }
      })
      .catch((error) => {
        console.error(error)
        setEnviando(false)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  return (
    <section className={"flex flex-col items-start gap-3 rounded-2xl border border-borde p-6 " + estado.fondo}>
      <Etiqueta texto={perfil.estado} color="gris" />
      <h2 className="text-xl leading-tight font-bold">{estado.titulo}</h2>
      {estado.texto !== "" && <p>{estado.texto}</p>}
      {comentario !== "" && (
        <blockquote className="w-full border-l-4 border-error pl-4 wrap-break-word">{comentario}</blockquote>
      )}

      <div className="flex w-full flex-col gap-2">
        <p className="text-sm">{porcentaje}% completo</p>
        <div
          className="h-3 w-full overflow-hidden rounded-full bg-white"
          role="progressbar"
          aria-label="Progreso de tu perfil"
          aria-valuenow={porcentaje}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className="h-3 rounded-full bg-vino" style={{ width: porcentaje + "%" }}></div>
        </div>
      </div>

      <Avisos error={error} exito={exito} />
      {puedeEnviar && (
        <Boton texto={enviando ? "Enviando..." : "Enviar a revisión"} tipo="primario" alHacerClic={enviar} disabled={enviando} />
      )}
    </section>
  )
}

export default EstadoPerfil
