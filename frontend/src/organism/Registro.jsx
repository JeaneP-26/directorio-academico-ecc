import { useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Campo from '../molecules/Campo.jsx'

const paises = ["Ecuador", "Colombia", "Perú", "Chile", "México", "Argentina", "España", "Otro"]
const tipos = ["Docente", "Investigador", "Estudiante", "Graduado"]

function Registro({ entrar, setPantalla }) {
  const [nombres, setNombres] = useState("")
  const [apellidos, setApellidos] = useState("")
  const [correo, setCorreo] = useState("")
  const [ciudad, setCiudad] = useState("")
  const [institucion, setInstitucion] = useState("")
  const [cargo, setCargo] = useState("")
  const [clave, setClave] = useState("")
  const [confirmar, setConfirmar] = useState("")
  const [pais, setPais] = useState("")
  const [tipo, setTipo] = useState("")
  const [acepta, setAcepta] = useState(false)
  const [error, setError] = useState("")
  const [cargando, setCargando] = useState(false)

  function validar() {
    const campos = [nombres, apellidos, correo, ciudad, institucion, cargo, clave, confirmar, pais]
    for (const campo of campos) {
      if (campo.trim() === "") {
        return "Llena todos los campos"
      }
    }
    if (!correo.includes("@")) {
      return "Escribe un correo válido"
    }
    if (clave.length < 8) {
      return "La contraseña debe tener mínimo 8 caracteres"
    }
    if (clave !== confirmar) {
      return "Las contraseñas no son iguales"
    }
    if (tipo === "") {
      return "Elige qué tipo de perfil tienes"
    }
    if (!acepta) {
      return "Acepta que tu información pública aparezca en el directorio"
    }
    return ""
  }

  function iniciarSesion() {
    fetch(API + "/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo: correo, clave: clave }),
    })
      .then((respuesta) => respuesta.json())
      .then((data) => {
        setCargando(false)
        if (data.detail) {
          setError(data.detail)
        } else {
          entrar(data)
          setPantalla("mi-perfil")
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setError("Tu cuenta ya fue creada, pero no se pudo iniciar la sesión. Entra desde Inicia sesión")
      })
  }

  function enviar(evento) {
    evento.preventDefault()

    const problema = validar()
    setError(problema)
    if (problema !== "") {
      return
    }

    setCargando(true)
    fetch(API + "/usuarios/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        correo: correo,
        clave: clave,
        nombres: nombres,
        apellidos: apellidos,
        pais: pais,
        ciudad: ciudad,
        institucion: institucion,
        cargo: cargo,
        tipo: tipo,
      }),
    })
      .then((respuesta) => respuesta.json())
      .then((data) => {
        if (data.detail) {
          setCargando(false)
          setError(data.detail)
        } else {
          iniciarSesion()
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  function claseTipo(opcion) {
    if (opcion === tipo) {
      return "border-vino bg-vino-claro text-vino"
    }
    return "border-borde bg-white text-texto"
  }

  return (
    <main className="w-full flex-1 p-4 md:p-10">
      <section className="mx-auto flex max-w-[760px] flex-col gap-6 rounded-2xl border border-borde bg-white p-6 md:p-8">
        <ol className="hidden items-center gap-3 md:flex">
          <li className="flex flex-1 items-center gap-2 text-vino" aria-current="step">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-vino text-white">1</span>
            <span className="whitespace-nowrap">Crea tu cuenta</span>
            <span className="h-0.5 flex-1 bg-borde"></span>
          </li>
          <li className="flex flex-1 items-center gap-2 text-texto-suave">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-borde">2</span>
            <span className="whitespace-nowrap">Completa tu perfil</span>
            <span className="h-0.5 flex-1 bg-borde"></span>
          </li>
          <li className="flex items-center gap-2 text-texto-suave">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-borde">3</span>
            <span className="whitespace-nowrap">Envía a revisión</span>
          </li>
        </ol>

        <div className="flex flex-col gap-2 md:hidden">
          <p className="text-vino">Paso 1 de 3 · Crea tu cuenta</p>
          <div className="h-2 rounded-full bg-borde">
            <div className="h-2 w-1/3 rounded-full bg-vino"></div>
          </div>
        </div>

        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">Crea tu cuenta</h1>
          <p className="text-texto-suave">Regístrate para armar tu perfil académico. Antes de publicarse en el directorio, un validador académico lo revisará.</p>
        </header>

        <form className="flex flex-col gap-6" onSubmit={enviar} noValidate>
          <div className="grid gap-4 md:grid-cols-2">
            <Campo etiqueta="Nombres" id="nombres" type="text" valor={nombres} cambiar={setNombres} placeholder="María" autoComplete="given-name" />
            <Campo etiqueta="Apellidos" id="apellidos" type="text" valor={apellidos} cambiar={setApellidos} placeholder="Cevallos" autoComplete="family-name" />
            <Campo etiqueta="Correo electrónico" id="correo" type="email" valor={correo} cambiar={setCorreo} placeholder="nombre@correo.com" autoComplete="email" />
            <div className="flex flex-col gap-1">
              <label htmlFor="pais">País</label>
              <select
                id="pais"
                className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
                value={pais}
                onChange={(evento) => setPais(evento.target.value)}
                autoComplete="country-name"
              >
                <option value="">Elige tu país</option>
                {paises.map((opcion) => (
                  <option key={opcion} value={opcion}>{opcion}</option>
                ))}
              </select>
            </div>
            <Campo etiqueta="Ciudad" id="ciudad" type="text" valor={ciudad} cambiar={setCiudad} placeholder="Quito" autoComplete="address-level2" />
            <Campo etiqueta="Institución" id="institucion" type="text" valor={institucion} cambiar={setInstitucion} placeholder="UIDE" autoComplete="organization" />
            <div className="md:col-span-2">
              <Campo etiqueta="Cargo académico" id="cargo" type="text" valor={cargo} cambiar={setCargo} placeholder="Docente investigadora" autoComplete="organization-title" />
            </div>
            <Campo etiqueta="Contraseña" id="clave" type="password" valor={clave} cambiar={setClave} placeholder="Mínimo 8 caracteres" autoComplete="new-password" />
            <Campo etiqueta="Confirmar contraseña" id="confirmar" type="password" valor={confirmar} cambiar={setConfirmar} placeholder="Repite tu contraseña" autoComplete="new-password" />
          </div>

          <fieldset>
            <legend className="mb-2">¿Qué tipo de perfil tienes?</legend>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {tipos.map((opcion) => (
                <label
                  key={opcion}
                  className={"relative cursor-pointer rounded-lg border-2 p-3 text-center has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-azul " + claseTipo(opcion)}
                >
                  <input
                    type="radio"
                    name="tipo"
                    className="sr-only"
                    value={opcion}
                    checked={tipo === opcion}
                    onChange={() => setTipo(opcion)}
                  />
                  {opcion}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex items-start gap-3">
            <input
              id="acepta"
              type="checkbox"
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-vino focus-visible:outline-3 focus-visible:outline-azul"
              checked={acepta}
              onChange={(evento) => setAcepta(evento.target.checked)}
            />
            <label htmlFor="acepta" className="cursor-pointer">Acepto que mi información pública aparezca en el directorio académico.</label>
          </div>

          {error !== "" && <Mensaje texto={error} tipo="error" />}

          <Boton texto={cargando ? "Creando cuenta..." : "Crear cuenta"} tipo="primario" type="submit" disabled={cargando} />

          <p className="text-center">
            ¿Ya tienes cuenta?{" "}
            <button
              type="button"
              className="cursor-pointer text-vino underline focus-visible:outline-3 focus-visible:outline-azul"
              onClick={() => setPantalla("login")}
            >
              Inicia sesión
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Registro
