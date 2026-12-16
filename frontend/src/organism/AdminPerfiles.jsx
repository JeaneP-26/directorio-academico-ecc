import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Filtro from '../molecules/Filtro.jsx'
import InformacionPostulante from '../molecules/InformacionPostulante.jsx'

const estados = [
  { valor: "Borrador", texto: "Borrador" },
  { valor: "Pendiente", texto: "Pendiente" },
  { valor: "Devuelto", texto: "Devuelto" },
  { valor: "Aprobado", texto: "Aprobado" },
  { valor: "Rechazado", texto: "Rechazado" },
]

const colores = {
  Borrador: "gris",
  Pendiente: "dorado",
  Devuelto: "azul",
  Aprobado: "exito",
  Rechazado: "error",
}

function AdminPerfiles({ usuario, cerrarSesion }) {
  const [perfiles, setPerfiles] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")
  const [filtro, setFiltro] = useState("")

  const [elegido, setElegido] = useState(null)
  const [cargandoPerfil, setCargandoPerfil] = useState(false)
  const [errorPerfil, setErrorPerfil] = useState("")

  function traer(ruta, alTerminar, alFallar) {
    fetch(API + ruta, {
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
        alFallar("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  useEffect(() => {
    traer(
      "/admin/perfiles",
      (data) => {
        setPerfiles(data)
        setCargando(false)
      },
      (texto) => {
        setError(texto)
        setCargando(false)
      }
    )
  }, [])

  useEffect(() => {
    if (elegido !== null) {
      document.getElementById("detalle").scrollIntoView()
    }
  }, [elegido])

  function ver(id) {
    setErrorPerfil("")
    setCargandoPerfil(true)
    traer(
      "/admin/perfiles/" + id,
      (data) => {
        setElegido(data)
        setCargandoPerfil(false)
      },
      (texto) => {
        setErrorPerfil(texto)
        setCargandoPerfil(false)
      }
    )
  }

  const visibles = perfiles.filter((perfil) => filtro === "" || perfil.estado === filtro)

  return (
    <>
      <section className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
        <h2 className="text-xl font-bold">Todos los perfiles</h2>
        <Filtro etiqueta="Filtrar por estado" id="filtro-estado" valor={filtro} cambiar={setFiltro} opciones={estados} />

        {error !== "" && <Mensaje texto={error} tipo="error" />}
        {cargando && <Mensaje texto="Cargando perfiles..." tipo="cargando" />}

        {!cargando && error === "" && visibles.length === 0 && (
          <p className="text-texto-suave">No hay perfiles en este estado.</p>
        )}

        {visibles.length > 0 && (
          <div className="relative overflow-x-auto">
            <table className="w-full text-left">
              <caption className="sr-only">Perfiles del directorio con su estado</caption>
              <thead>
                <tr className="border-b border-borde">
                  <th scope="col" className="py-3 pr-4">Nombre</th>
                  <th scope="col" className="py-3 pr-4">Tipo</th>
                  <th scope="col" className="py-3 pr-4">Institución</th>
                  <th scope="col" className="py-3 pr-4">Estado</th>
                  <th scope="col" className="py-3 pr-1">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((perfil) => (
                  <tr key={perfil.id} className="border-b border-borde last:border-b-0">
                    <td className="py-3 pr-4 font-bold">{perfil.nombres} {perfil.apellidos}</td>
                    <td className="py-3 pr-4">{perfil.tipo}</td>
                    <td className="py-3 pr-4">{perfil.institucion}</td>
                    <td className="py-3 pr-4">
                      <Etiqueta texto={perfil.estado} color={colores[perfil.estado]} />
                    </td>
                    <td className="py-3 pr-1">
                      <Boton
                        texto="Ver"
                        tipo="secundario"
                        alHacerClic={() => ver(perfil.id)}
                        disabled={cargandoPerfil}
                        descripcion={"Ver el perfil de " + perfil.nombres + " " + perfil.apellidos}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {errorPerfil !== "" && <Mensaje texto={errorPerfil} tipo="error" />}
        {cargandoPerfil && <Mensaje texto="Cargando perfil..." tipo="cargando" />}
      </section>

      {elegido !== null && (
        <section id="detalle" className="flex flex-col gap-6 rounded-2xl border border-borde bg-white p-6">
          <h2 className="text-xl font-bold">Detalle del perfil</h2>
          <InformacionPostulante perfil={elegido} />
          <Boton texto="Cerrar" tipo="secundario" alHacerClic={() => setElegido(null)} />
        </section>
      )}
    </>
  )
}

export default AdminPerfiles
