import { useState } from 'react'
import API from '../api.js'
import Cabecera from '../organism/Cabecera.jsx'
import PiePagina from '../organism/PiePagina.jsx'
import Directorio from '../organism/Directorio.jsx'
import PerfilPublico from '../organism/PerfilPublico.jsx'
import Login from '../organism/Login.jsx'
import Registro from '../organism/Registro.jsx'
import MiPerfil from '../organism/MiPerfil.jsx'
import PanelValidador from '../organism/PanelValidador.jsx'
import PanelAdmin from '../organism/PanelAdmin.jsx'

function MainPage() {
  const [usuario, setUsuario] = useState(null)
  const [pantalla, setPantalla] = useState("inicio")
  const [perfilId, setPerfilId] = useState(null)
  const [menuAbierto, setMenuAbierto] = useState(false)

  function verPerfil(id) {
    setPerfilId(id)
    setPantalla("perfil")
  }

  function entrar(datos) {
    setUsuario(datos)
    setPantalla("inicio")
  }

  function actualizarNombre(nombres, apellidos) {
    setUsuario((actual) => {
      if (actual === null) {
        return null
      }
      return { ...actual, nombres: nombres, apellidos: apellidos }
    })
  }

  function cerrarSesion() {
    fetch(API + "/usuarios/logout", {
      method: "POST",
      headers: { Authorization: "Bearer " + usuario.token },
    })
      .then(() => {
        setUsuario(null)
        setPantalla("inicio")
      })
      .catch((error) => {
        console.error(error)
        setUsuario(null)
        setPantalla("inicio")
      })
  }

  const esAdmin = usuario !== null && usuario.rol === "Administrador"
  const esValidador = usuario !== null && (usuario.rol === "Validador" || usuario.rol === "Administrador")

  let contenido = <Directorio usuario={usuario} setPantalla={setPantalla} verPerfil={verPerfil} />

  if (pantalla === "perfil") {
    contenido = <PerfilPublico perfilId={perfilId} setPantalla={setPantalla} />
  }
  if (pantalla === "login") {
    contenido = <Login entrar={entrar} setPantalla={setPantalla} />
  }
  if (pantalla === "registro") {
    contenido = <Registro entrar={entrar} setPantalla={setPantalla} />
  }
  if (pantalla === "mi-perfil" && usuario) {
    contenido = <MiPerfil usuario={usuario} setPantalla={setPantalla} cerrarSesion={cerrarSesion} actualizarNombre={actualizarNombre} />
  }
  if (pantalla === "validador" && esValidador) {
    contenido = <PanelValidador usuario={usuario} setPantalla={setPantalla} cerrarSesion={cerrarSesion} />
  }
  if (pantalla === "admin" && esAdmin) {
    contenido = <PanelAdmin usuario={usuario} setPantalla={setPantalla} cerrarSesion={cerrarSesion} />
  }

  return (
    <div className="flex min-h-screen flex-col bg-fondo text-texto">
      <Cabecera
        usuario={usuario}
        pantalla={pantalla}
        setPantalla={setPantalla}
        cerrarSesion={cerrarSesion}
        menuAbierto={menuAbierto}
        setMenuAbierto={setMenuAbierto}
      />
      {contenido}
      <PiePagina />
    </div>
  )
}

export default MainPage
