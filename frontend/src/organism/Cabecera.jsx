import Logo from '../atoms/Logo.jsx'
import Boton from '../atoms/Boton.jsx'
import Avatar from '../atoms/Avatar.jsx'

function Cabecera({ usuario, pantalla, setPantalla, cerrarSesion, menuAbierto, setMenuAbierto }) {
  const opciones = [{ texto: "Directorio", destino: "inicio" }]
  let rol = ""

  if (usuario) {
    rol = usuario.rol
    if (rol === "Academico") {
      rol = "Académico"
    }
    opciones.push({ texto: "Mi perfil", destino: "mi-perfil" })
    if (usuario.rol === "Validador" || usuario.rol === "Administrador") {
      opciones.push({ texto: "Validación", destino: "validador" })
    }
    if (usuario.rol === "Administrador") {
      opciones.push({ texto: "Administración", destino: "admin" })
    }
  } else {
    opciones.push({ texto: "Postúlate", destino: "registro" })
  }

  let claseNav = "hidden md:block"
  if (menuAbierto) {
    claseNav = "block"
  }

  function ir(destino) {
    setPantalla(destino)
    setMenuAbierto(false)
  }

  function salir() {
    setMenuAbierto(false)
    cerrarSesion()
  }

  function colorOpcion(destino) {
    if (destino === pantalla) {
      return "text-vino"
    }
    return "text-azul"
  }

  return (
    <header className="border-b-4 border-dorado bg-white px-6 py-4">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between">
          <Logo ir={() => ir("inicio")} />
          <button
            type="button"
            className="size-12 cursor-pointer rounded-lg text-3xl text-azul focus-visible:outline-3 focus-visible:outline-azul md:hidden"
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            ☰
          </button>
        </div>

        <nav className={claseNav} aria-label="Menú principal">
          <ul className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-end">
            {opciones.map((opcion) => (
              <li key={opcion.destino}>
                <button
                  type="button"
                  className={"cursor-pointer rounded-lg py-2 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul " + colorOpcion(opcion.destino)}
                  aria-current={opcion.destino === pantalla ? "page" : undefined}
                  onClick={() => ir(opcion.destino)}
                >
                  {opcion.texto}
                </button>
              </li>
            ))}

            {!usuario && (
              <li>
                <Boton texto="Iniciar sesión" tipo="primario" alHacerClic={() => ir("login")} />
              </li>
            )}

            {usuario && (
              <li className="flex items-center gap-2">
                <Avatar nombres={usuario.nombres} apellidos={usuario.apellidos} foto="" tamano="chico" />
                <p className="leading-tight">
                  <span className="block">{usuario.nombres} {usuario.apellidos}</span>
                  <span className="block text-sm text-texto-suave">{rol}</span>
                </p>
              </li>
            )}

            {usuario && (
              <li>
                <Boton texto="Cerrar sesión" tipo="secundario" alHacerClic={salir} />
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Cabecera
