import { useEffect, useState } from 'react'
import API from '../api.js'
import Mensaje from '../atoms/Mensaje.jsx'

function AdminAuditoria({ usuario, cerrarSesion }) {
  const [acciones, setAcciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(API + "/admin/auditoria", {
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
          setAcciones(data)
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }, [])

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
      <h2 className="text-xl font-bold">Registro de actividad</h2>
      <p className="text-texto-suave">Últimas 50 acciones realizadas en el sistema.</p>

      {error !== "" && <Mensaje texto={error} tipo="error" />}
      {cargando && <Mensaje texto="Cargando actividad..." tipo="cargando" />}

      {!cargando && error === "" && acciones.length === 0 && <p>Todavía no hay actividad registrada.</p>}

      {acciones.length > 0 && (
        <div className="relative overflow-x-auto">
          <table className="w-full text-left">
            <caption className="sr-only">Últimas acciones, de la más nueva a la más antigua</caption>
            <thead>
              <tr className="border-b border-borde">
                <th scope="col" className="py-3 pr-4">Fecha</th>
                <th scope="col" className="py-3 pr-4">Usuario</th>
                <th scope="col" className="py-3">Acción</th>
              </tr>
            </thead>
            <tbody>
              {acciones.map((registro) => (
                <tr key={registro.id} className="border-b border-borde last:border-b-0">
                  <td className="py-3 pr-4 whitespace-nowrap">{registro.fecha}</td>
                  <td className="py-3 pr-4">{registro.correo}</td>
                  <td className="min-w-64 py-3">{registro.accion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default AdminAuditoria
