import { useEffect, useState } from 'react'
import API from '../api.js'
import Mensaje from '../atoms/Mensaje.jsx'
import TarjetaDato from '../molecules/TarjetaDato.jsx'

function AdminResumen({ usuario, cerrarSesion }) {
  const [resumen, setResumen] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(API + "/admin/resumen", {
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
          setError(data.detail)
        } else {
          setResumen(data)
        }
      })
      .catch((error) => {
        console.error(error)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }, [])

  if (error !== "") {
    return <Mensaje texto={error} tipo="error" />
  }

  if (resumen === null) {
    return <Mensaje texto="Cargando resumen..." tipo="cargando" />
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Resumen</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <TarjetaDato numero={resumen.usuarios} texto="Usuarios registrados" color="azul" />
        <TarjetaDato numero={resumen.perfiles_publicados} texto="Perfiles aprobados" color="exito" />
        <TarjetaDato numero={resumen.pendientes} texto="Perfiles pendientes" color="vino" />
        <TarjetaDato numero={resumen.instituciones} texto="Instituciones" color="azul" />
        <TarjetaDato numero={resumen.por_estado.Borrador} texto="Perfiles en borrador" color="vino" />
        <TarjetaDato numero={resumen.por_estado.Devuelto} texto="Perfiles devueltos" color="azul" />
        <TarjetaDato numero={resumen.por_estado.Rechazado} texto="Perfiles rechazados" color="error" />
      </div>
    </section>
  )
}

export default AdminResumen
