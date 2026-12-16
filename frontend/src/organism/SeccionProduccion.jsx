import { useState } from 'react'
import Boton from '../atoms/Boton.jsx'
import BotonEliminar from '../atoms/BotonEliminar.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'
import Selector from '../molecules/Selector.jsx'

const tipos = ["Artículo científico", "Libro", "Capítulo de libro", "Patente", "Proyecto de investigación", "Dirección de tesis"]

function SeccionProduccion({ perfil, agregar, borrar, guardando, error, mostrarError, exito }) {
  const [tipo, setTipo] = useState("")
  const [titulo, setTitulo] = useState("")
  const [anio, setAnio] = useState("")
  const [detalle, setDetalle] = useState("")
  const [lugar, setLugar] = useState("formulario")

  function limpiar() {
    setTipo("")
    setTitulo("")
    setAnio("")
    setDetalle("")
  }

  function enviar(evento) {
    evento.preventDefault()
    setLugar("formulario")

    if (tipo === "" || titulo.trim() === "" || anio.trim() === "") {
      mostrarError("Elige el tipo y escribe el título y el año")
      return
    }

    const numero = Number(anio)
    if (!Number.isInteger(numero) || numero < 1950 || numero > 2030) {
      mostrarError("El año debe estar entre 1950 y 2030")
      return
    }

    const datos = {
      tipo: tipo,
      titulo: titulo.trim(),
      anio: numero,
      detalle: detalle.trim(),
    }
    agregar("producciones", datos, limpiar)
  }

  function eliminar(id) {
    setLugar("lista")
    borrar("producciones", id)
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-borde bg-white p-6">
      <h2 className="text-xl font-bold">Producción científica</h2>

      {perfil.producciones.length === 0 ? (
        <p className="text-texto-suave">Sin información registrada.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {perfil.producciones.map((produccion) => (
            <li key={produccion.id} className="flex items-start justify-between gap-4 rounded-lg bg-fondo p-4">
              <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                <Etiqueta texto={produccion.tipo} color="azul" />
                <h3 className="w-full font-bold wrap-break-word">{produccion.titulo}</h3>
                <p className="w-full wrap-break-word text-texto-suave">
                  {produccion.detalle !== "" && produccion.detalle + " · "}{produccion.anio}
                </p>
              </div>
              <BotonEliminar nombre={produccion.titulo} alHacerClic={() => eliminar(produccion.id)} disabled={guardando} />
            </li>
          ))}
        </ul>
      )}

      {lugar === "lista" && <Avisos error={error} exito={exito} />}

      <form className="flex flex-col gap-4 border-t border-borde pt-6" onSubmit={enviar} noValidate>
        <h3 className="text-lg font-bold">Agregar producción</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Selector etiqueta="Tipo" id="tipo" valor={tipo} cambiar={setTipo} opciones={tipos} vacia="Elige un tipo" />
          <Campo etiqueta="Título" id="titulo" type="text" valor={titulo} cambiar={setTitulo} />
          <Campo etiqueta="Año" id="anio" type="number" valor={anio} cambiar={setAnio} placeholder="2024" />
          <Campo etiqueta="Detalle (opcional)" id="detalle" type="text" valor={detalle} cambiar={setDetalle} ayuda="Por ejemplo, la revista o la editorial" />
        </div>
        {lugar === "formulario" && <Avisos error={error} exito={exito} />}
        <Boton texto={guardando && lugar === "formulario" ? "Agregando..." : "Agregar producción"} tipo="primario" type="submit" disabled={guardando} />
      </form>
    </section>
  )
}

export default SeccionProduccion
