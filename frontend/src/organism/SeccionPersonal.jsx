import { useState } from 'react'
import Avatar from '../atoms/Avatar.jsx'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Campo from '../molecules/Campo.jsx'

const paises = ["Ecuador", "Colombia", "Perú", "Chile", "México", "Argentina", "España", "Otro"]
const tipos = ["Docente", "Investigador", "Estudiante", "Graduado"]

function SeccionPersonal({ perfil, guardar, guardando, error, mostrarError, exito }) {
  const [nombres, setNombres] = useState(perfil.nombres)
  const [apellidos, setApellidos] = useState(perfil.apellidos)
  const [ciudad, setCiudad] = useState(perfil.ciudad)
  const [pais, setPais] = useState(perfil.pais)
  const [institucion, setInstitucion] = useState(perfil.institucion)
  const [cargo, setCargo] = useState(perfil.cargo)
  const [tipo, setTipo] = useState(perfil.tipo)
  const [foto, setFoto] = useState(perfil.foto)
  const [biografia, setBiografia] = useState(perfil.biografia)

  const enlaceFoto = foto.trim()
  const fotoValida = enlaceFoto.startsWith("https://")

  function enviar(evento) {
    evento.preventDefault()

    if (nombres.trim() === "" || apellidos.trim() === "") {
      mostrarError("Los nombres y apellidos son obligatorios")
      return
    }
    if (enlaceFoto !== "" && !fotoValida) {
      mostrarError("Los enlaces deben empezar con https://")
      return
    }

    guardar({
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      ciudad: ciudad.trim(),
      pais: pais,
      institucion: institucion.trim(),
      cargo: cargo.trim(),
      tipo: tipo,
      foto: enlaceFoto,
      biografia: biografia.trim(),
    })
  }

  return (
    <section className="rounded-2xl border border-borde bg-white p-6">
      <form className="flex flex-col gap-6" onSubmit={enviar} noValidate>
        <h2 className="text-xl font-bold">Información personal</h2>

        <div className="size-30">
          <Avatar nombres={nombres} apellidos={apellidos} foto={fotoValida ? enlaceFoto : ""} tamano="grande" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Campo etiqueta="Nombres" id="nombres" type="text" valor={nombres} cambiar={setNombres} autoComplete="given-name" />
          <Campo etiqueta="Apellidos" id="apellidos" type="text" valor={apellidos} cambiar={setApellidos} autoComplete="family-name" />
          <div className="flex flex-col gap-1">
            <label htmlFor="pais">País</label>
            <select
              id="pais"
              className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
              value={pais}
              onChange={(evento) => setPais(evento.target.value)}
              autoComplete="country-name"
            >
              {paises.map((opcion) => (
                <option key={opcion} value={opcion}>{opcion}</option>
              ))}
            </select>
          </div>
          <Campo etiqueta="Ciudad" id="ciudad" type="text" valor={ciudad} cambiar={setCiudad} autoComplete="address-level2" />
          <Campo etiqueta="Institución" id="institucion" type="text" valor={institucion} cambiar={setInstitucion} autoComplete="organization" />
          <Campo etiqueta="Cargo académico" id="cargo" type="text" valor={cargo} cambiar={setCargo} autoComplete="organization-title" />
          <div className="flex flex-col gap-1">
            <label htmlFor="tipo">Tipo de perfil</label>
            <select
              id="tipo"
              className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
              value={tipo}
              onChange={(evento) => setTipo(evento.target.value)}
            >
              {tipos.map((opcion) => (
                <option key={opcion} value={opcion}>{opcion}</option>
              ))}
            </select>
          </div>
          <Campo etiqueta="Foto (URL de una imagen, opcional)" id="foto" type="url" valor={foto} cambiar={setFoto} placeholder="https://..." />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="biografia">Biografía</label>
          <textarea
            id="biografia"
            rows="6"
            className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
            value={biografia}
            onChange={(evento) => setBiografia(evento.target.value)}
            placeholder="Cuenta quién eres y en qué trabajas"
          ></textarea>
        </div>

        {error !== "" && <Mensaje texto={error} tipo="error" />}
        <div role="status">{exito !== "" && <Mensaje texto={exito} tipo="exito" />}</div>

        <Boton texto={guardando ? "Guardando..." : "Guardar cambios"} tipo="primario" type="submit" disabled={guardando} />
      </form>
    </section>
  )
}

export default SeccionPersonal
