import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'
import Filtro from '../molecules/Filtro.jsx'
import Selector from '../molecules/Selector.jsx'

const roles = [
  { valor: "Academico", texto: "Académico" },
  { valor: "Validador", texto: "Validador" },
  { valor: "Administrador", texto: "Administrador" },
]

const etiquetas = {
  Academico: { texto: "Académico", color: "gris" },
  Validador: { texto: "Validador", color: "azul" },
  Administrador: { texto: "Administrador", color: "vino" },
}

const paises = ["Ecuador", "Colombia", "Perú", "Chile", "México", "Argentina", "España", "Otro"]
const tipos = ["Docente", "Investigador", "Estudiante", "Graduado"]

const sinConexion = "No se pudo conectar con la API. ¿Está prendida?"

function AdminUsuarios({ usuario, cerrarSesion }) {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorLista, setErrorLista] = useState("")

  const [nombres, setNombres] = useState("")
  const [apellidos, setApellidos] = useState("")
  const [correo, setCorreo] = useState("")
  const [clave, setClave] = useState("")
  const [rol, setRol] = useState("")
  const [pais, setPais] = useState("")
  const [ciudad, setCiudad] = useState("")
  const [institucion, setInstitucion] = useState("")
  const [cargo, setCargo] = useState("")
  const [tipo, setTipo] = useState("")

  const [busqueda, setBusqueda] = useState("")
  const [filtroRol, setFiltroRol] = useState("")

  const [guardando, setGuardando] = useState(false)
  const [lugar, setLugar] = useState("formulario")
  const [error, setError] = useState("")
  const [exito, setExito] = useState("")

  function cargar() {
    setErrorLista("")
    fetch(API + "/admin/usuarios", {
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
          setErrorLista(data.detail)
        } else {
          setUsuarios(data)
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
    fetch(API + "/admin/usuarios" + ruta, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + usuario.token,
      },
      body: JSON.stringify(datos),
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

  function limpiar() {
    setNombres("")
    setApellidos("")
    setCorreo("")
    setClave("")
    setRol("")
    setPais("")
    setCiudad("")
    setInstitucion("")
    setCargo("")
    setTipo("")
  }

  function crear(evento) {
    evento.preventDefault()
    setLugar("formulario")
    setExito("")

    const campos = [nombres, apellidos, correo, clave, rol, pais, ciudad, institucion, cargo, tipo]
    for (const campo of campos) {
      if (campo.trim() === "") {
        setError("Llena todos los campos")
        return
      }
    }
    if (clave.length < 8) {
      setError("La contraseña debe tener mínimo 8 caracteres")
      return
    }

    const datos = {
      correo: correo.trim(),
      clave: clave,
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      pais: pais,
      ciudad: ciudad.trim(),
      institucion: institucion.trim(),
      cargo: cargo.trim(),
      tipo: tipo,
      rol: rol,
    }
    mandar("POST", "", datos, "Usuario creado", limpiar)
  }

  function cambiarRol(cuenta, nuevoRol) {
    const nombre = cuenta.nombres + " " + cuenta.apellidos
    if (!confirm("¿Seguro que quieres cambiar el rol de " + nombre + " a " + etiquetas[nuevoRol].texto + "?")) {
      return
    }

    setLugar("tabla")
    const texto = nombre + " ahora tiene el rol " + etiquetas[nuevoRol].texto
    mandar("PUT", "/" + cuenta.id + "/rol", { rol: nuevoRol }, texto, () => {})
  }

  function cambiarEstado(cuenta) {
    const nombre = cuenta.nombres + " " + cuenta.apellidos
    if (cuenta.activo && !confirm("¿Desactivar la cuenta de " + nombre + "? Ya no podrá iniciar sesión.")) {
      return
    }

    setLugar("tabla")
    const texto = cuenta.activo ? "Cuenta desactivada: " + nombre : "Cuenta activada: " + nombre
    mandar("PUT", "/" + cuenta.id + "/estado", { activo: !cuenta.activo }, texto, () => {})
  }

  const buscado = busqueda.trim().toLowerCase()
  const visibles = usuarios.filter((cuenta) => {
    const datos = cuenta.nombres + " " + cuenta.apellidos + " " + cuenta.correo
    return datos.toLowerCase().includes(buscado) && (filtroRol === "" || cuenta.rol === filtroRol)
  })

  return (
    <>
      <section className="rounded-2xl border border-borde bg-white p-6">
        <form className="flex flex-col gap-4" onSubmit={crear} noValidate>
          <h2 className="text-xl font-bold">Crear usuario</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Campo etiqueta="Nombres" id="nombres" type="text" valor={nombres} cambiar={setNombres} autoComplete="off" />
            <Campo etiqueta="Apellidos" id="apellidos" type="text" valor={apellidos} cambiar={setApellidos} autoComplete="off" />
            <Campo etiqueta="Correo electrónico" id="correo" type="email" valor={correo} cambiar={setCorreo} placeholder="nombre@correo.com" autoComplete="off" />
            <Campo etiqueta="Contraseña" id="clave" type="password" valor={clave} cambiar={setClave} placeholder="Mínimo 8 caracteres" autoComplete="new-password" />
            <Filtro etiqueta="Rol" id="rol" valor={rol} cambiar={setRol} opciones={roles} vacia="Elige un rol" />
            <Selector etiqueta="Tipo de perfil" id="tipo" valor={tipo} cambiar={setTipo} opciones={tipos} vacia="Elige un tipo" />
            <Selector etiqueta="País" id="pais" valor={pais} cambiar={setPais} opciones={paises} vacia="Elige un país" />
            <Campo etiqueta="Ciudad" id="ciudad" type="text" valor={ciudad} cambiar={setCiudad} autoComplete="off" />
            <Campo etiqueta="Institución" id="institucion" type="text" valor={institucion} cambiar={setInstitucion} autoComplete="off" />
            <Campo etiqueta="Cargo académico" id="cargo" type="text" valor={cargo} cambiar={setCargo} autoComplete="off" />
          </div>
          {lugar === "formulario" && <Avisos error={error} exito={exito} />}
          <Boton texto={guardando && lugar === "formulario" ? "Creando..." : "Crear usuario"} tipo="primario" type="submit" disabled={guardando} />
        </form>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
        <h2 className="text-xl font-bold">Usuarios registrados</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <Campo etiqueta="Buscar por nombre o correo" id="busqueda" type="search" valor={busqueda} cambiar={setBusqueda} autoComplete="off" />
          <Filtro etiqueta="Filtrar por rol" id="filtro-rol" valor={filtroRol} cambiar={setFiltroRol} opciones={roles} />
        </div>

        {lugar === "tabla" && <Avisos error={error} exito={exito} />}
        {errorLista !== "" && <Mensaje texto={errorLista} tipo="error" />}
        {cargando && <Mensaje texto="Cargando usuarios..." tipo="cargando" />}

        {!cargando && errorLista === "" && visibles.length === 0 && (
          <p className="text-texto-suave">No hay usuarios con esos filtros.</p>
        )}

        {visibles.length > 0 && (
          <div className="relative overflow-x-auto">
            <table className="w-full text-left">
              <caption className="sr-only">Usuarios registrados con su rol y estado</caption>
              <thead>
                <tr className="border-b border-borde">
                  <th scope="col" className="py-3 pr-4">Nombre</th>
                  <th scope="col" className="py-3 pr-4">Correo</th>
                  <th scope="col" className="py-3 pr-4">Rol</th>
                  <th scope="col" className="py-3 pr-4">Estado</th>
                  <th scope="col" className="py-3 pr-1">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((cuenta) => (
                  <tr key={cuenta.id} className="border-b border-borde last:border-b-0">
                    <td className="py-3 pr-4 font-bold">{cuenta.nombres} {cuenta.apellidos}</td>
                    <td className="py-3 pr-4">{cuenta.correo}</td>
                    <td className="py-3 pr-4">
                      <Etiqueta texto={etiquetas[cuenta.rol].texto} color={etiquetas[cuenta.rol].color} />
                    </td>
                    <td className="py-3 pr-4">
                      <Etiqueta texto={cuenta.activo ? "Activo" : "Inactivo"} color={cuenta.activo ? "exito" : "error"} />
                    </td>
                    <td className="py-3 pr-1">
                      {cuenta.id === usuario.id ? (
                        <span className="text-texto-suave">Tu cuenta</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <label htmlFor={"rol-" + cuenta.id} className="sr-only">Rol de {cuenta.nombres} {cuenta.apellidos}</label>
                          <select
                            id={"rol-" + cuenta.id}
                            className="rounded-lg border border-texto-suave bg-white px-2 py-3 focus-visible:outline-3 focus-visible:outline-azul disabled:opacity-50"
                            value={cuenta.rol}
                            onChange={(evento) => cambiarRol(cuenta, evento.target.value)}
                            disabled={guardando}
                          >
                            {roles.map((opcion) => (
                              <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
                            ))}
                          </select>
                          <Boton
                            texto={cuenta.activo ? "Desactivar" : "Activar"}
                            tipo={cuenta.activo ? "peligro" : "exito"}
                            alHacerClic={() => cambiarEstado(cuenta)}
                            disabled={guardando}
                            descripcion={(cuenta.activo ? "Desactivar a " : "Activar a ") + cuenta.nombres + " " + cuenta.apellidos}
                          />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

export default AdminUsuarios
