import { useState } from 'react'
import Boton from '../atoms/Boton.jsx'
import BotonEliminar from '../atoms/BotonEliminar.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'
import Selector from '../molecules/Selector.jsx'

const niveles = ["Licenciatura", "Especialización", "Maestría", "Doctorado", "Posdoctorado"]

function SeccionFormacion({ perfil, agregar, borrar, guardando, error, mostrarError, exito }) {
  const [titulo, setTitulo] = useState("")
  const [nivel, setNivel] = useState("")
  const [universidad, setUniversidad] = useState("")
  const [pais, setPais] = useState("")
  const [anio, setAnio] = useState("")
  const [area, setArea] = useState("")
  const [lugar, setLugar] = useState("formulario")

  function limpiar() {
    setTitulo("")
    setNivel("")
    setUniversidad("")
    setPais("")
    setAnio("")
    setArea("")
  }

  function enviar(evento) {
    evento.preventDefault()
    setLugar("formulario")

    const campos = [titulo, nivel, universidad, pais, anio, area]
    for (const campo of campos) {
      if (campo.trim() === "") {
        mostrarError("Llena todos los campos")
        return
      }
    }

    const numero = Number(anio)
    if (!Number.isInteger(numero) || numero < 1950 || numero > 2030) {
      mostrarError("El año debe estar entre 1950 y 2030")
      return
    }

    const datos = {
      titulo: titulo.trim(),
      nivel: nivel,
      universidad: universidad.trim(),
      pais: pais.trim(),
      anio: numero,
      area: area.trim(),
    }
    agregar("formaciones", datos, limpiar)
  }

  function eliminar(id) {
    setLugar("lista")
    borrar("formaciones", id)
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-borde bg-white p-6">
      <h2 className="text-xl font-bold">Formación académica</h2>

      {perfil.formaciones.length === 0 ? (
        <p className="text-texto-suave">Sin información registrada.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {perfil.formaciones.map((formacion) => (
            <li key={formacion.id} className="flex items-start justify-between gap-4 rounded-lg bg-fondo p-4">
              <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                <h3 className="w-full font-bold wrap-break-word text-azul">{formacion.titulo}</h3>
                <Etiqueta texto={formacion.nivel} color="dorado" />
                <p className="w-full wrap-break-word text-texto-suave">{formacion.universidad} · {formacion.pais} · {formacion.anio}</p>
              </div>
              <BotonEliminar nombre={formacion.titulo} alHacerClic={() => eliminar(formacion.id)} disabled={guardando} />
            </li>
          ))}
        </ul>
      )}

      {lugar === "lista" && <Avisos error={error} exito={exito} />}

      <form className="flex flex-col gap-4 border-t border-borde pt-6" onSubmit={enviar} noValidate>
        <h3 className="text-lg font-bold">Agregar título</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Campo etiqueta="Título" id="titulo" type="text" valor={titulo} cambiar={setTitulo} placeholder="Ingeniería en Software" />
          <Selector etiqueta="Nivel académico" id="nivel" valor={nivel} cambiar={setNivel} opciones={niveles} vacia="Elige un nivel" />
          <Campo etiqueta="Universidad" id="universidad" type="text" valor={universidad} cambiar={setUniversidad} placeholder="UIDE" />
          <Campo etiqueta="País" id="pais" type="text" valor={pais} cambiar={setPais} placeholder="Ecuador" />
          <Campo etiqueta="Año" id="anio" type="number" valor={anio} cambiar={setAnio} placeholder="2024" />
          <Campo etiqueta="Área" id="area" type="text" valor={area} cambiar={setArea} placeholder="Computación" />
        </div>
        {lugar === "formulario" && <Avisos error={error} exito={exito} />}
        <Boton texto={guardando && lugar === "formulario" ? "Agregando..." : "Agregar título"} tipo="primario" type="submit" disabled={guardando} />
      </form>
    </section>
  )
}

export default SeccionFormacion
