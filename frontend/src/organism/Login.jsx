import { useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Campo from '../molecules/Campo.jsx'

const beneficios = [
  "Encuentra expertos por área de conocimiento",
  "Muestra tu trabajo a otras instituciones",
  "Arma redes de colaboración nacional e internacional",
]

function Login({ entrar, setPantalla }) {
  const [correo, setCorreo] = useState("")
  const [clave, setClave] = useState("")
  const [error, setError] = useState("")
  const [cargando, setCargando] = useState(false)

  function enviar(evento) {
    evento.preventDefault()
    setError("")

    if (correo.trim() === "" || clave === "") {
      setError("Escribe tu correo y tu contraseña")
      return
    }
    if (!correo.includes("@")) {
      setError("Escribe un correo válido")
      return
    }

    setCargando(true)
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
        }
      })
      .catch((error) => {
        console.error(error)
        setCargando(false)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }

  return (
    <main className="flex w-full flex-1 flex-col md:flex-row">
      <section className="flex flex-col justify-center gap-6 bg-vino p-6 text-white md:w-1/2 md:p-12">
        <p className="hidden text-sm text-dorado md:block">BIENVENIDO DE NUEVO</p>
        <h1 className="text-2xl font-bold md:text-5xl">Conecta con el talento académico</h1>
        <p className="hidden md:block">Un solo lugar para encontrar a docentes, investigadores, estudiantes y graduados.</p>
        <ul className="hidden flex-col gap-4 md:flex">
          {beneficios.map((beneficio) => (
            <li key={beneficio} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-dorado text-azul" aria-hidden="true">✓</span>
              {beneficio}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-1 items-center justify-center p-6 md:w-1/2">
        <form className="flex w-full max-w-[460px] flex-col gap-4 rounded-2xl border border-borde bg-white p-6 md:p-8" onSubmit={enviar} noValidate>
          <h2 className="text-2xl font-bold">Iniciar sesión</h2>
          <p className="text-texto-suave">Entra con tu correo y tu contraseña.</p>

          <Campo etiqueta="Correo electrónico" id="correo" type="email" valor={correo} cambiar={setCorreo} placeholder="nombre@correo.com" autoComplete="email" />
          <Campo etiqueta="Contraseña" id="clave" type="password" valor={clave} cambiar={setClave} placeholder="Tu contraseña" autoComplete="current-password" />

          {error !== "" && <Mensaje texto={error} tipo="error" />}

          <Boton texto={cargando ? "Entrando..." : "Entrar"} tipo="primario" type="submit" disabled={cargando} />

          <p className="text-center">
            ¿Aún no tienes cuenta?{" "}
            <button
              type="button"
              className="cursor-pointer text-vino underline focus-visible:outline-3 focus-visible:outline-azul"
              onClick={() => setPantalla("registro")}
            >
              Regístrate aquí
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Login
