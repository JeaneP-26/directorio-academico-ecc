import { useState } from 'react'
import Boton from '../atoms/Boton.jsx'
import BotonEliminar from '../atoms/BotonEliminar.jsx'
import Avisos from '../molecules/Avisos.jsx'
import Campo from '../molecules/Campo.jsx'
import Selector from '../molecules/Selector.jsx'

const niveles = ["Básico", "Intermedio", "Avanzado", "Nativo"]

function SeccionIdiomas({ perfil, agregar, borrar, guardando, error, mostrarError, exito }) {
  const [idioma, setIdioma] = useState("")
  const [lectura, setLectura] = useState("")
  const [escritura, setEscritura] = useState("")
  const [conversacion, setConversacion] = useState("")
  const [lugar, setLugar] = useState("formulario")

  function limpiar() {
    setIdioma("")
    setLectura("")
    setEscritura("")
    setConversacion("")
  }

  function enviar(evento) {
    evento.preventDefault()
    setLugar("formulario")

    if (idioma.trim() === "" || lectura === "" || escritura === "" || conversacion === "") {
      mostrarError("Llena todos los campos")
      return
    }

    const datos = {
      idioma: idioma.trim(),
      lectura: lectura,
      escritura: escritura,
      conversacion: conversacion,
    }
    agregar("idiomas", datos, limpiar)
  }

  function eliminar(id) {
    setLugar("lista")
    borrar("idiomas", id)
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-borde bg-white p-6">
      <h2 className="text-xl font-bold">Idiomas</h2>

      {perfil.idiomas.length === 0 ? (
        <p className="text-texto-suave">Sin información registrada.</p>
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full text-left">
            <caption className="sr-only">Idiomas que ya agregaste y tu nivel en cada uno</caption>
            <thead>
              <tr className="border-b border-borde">
                <th scope="col" className="py-3 pr-4">Idioma</th>
                <th scope="col" className="py-3 pr-4">Lectura</th>
                <th scope="col" className="py-3 pr-4">Escritura</th>
                <th scope="col" className="py-3 pr-4">Conversación</th>
                <th scope="col" className="py-3 pr-1">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {perfil.idiomas.map((item) => (
                <tr key={item.id} className="border-b border-borde last:border-b-0">
                  <td className="py-3 pr-4 font-bold">{item.idioma}</td>
                  <td className="py-3 pr-4">{item.lectura}</td>
                  <td className="py-3 pr-4">{item.escritura}</td>
                  <td className="py-3 pr-4">{item.conversacion}</td>
                  <td className="py-3 pr-1 text-right">
                    <BotonEliminar nombre={item.idioma} alHacerClic={() => eliminar(item.id)} disabled={guardando} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {lugar === "lista" && <Avisos error={error} exito={exito} />}

      <form className="flex flex-col gap-4 border-t border-borde pt-6" onSubmit={enviar} noValidate>
        <h3 className="text-lg font-bold">Agregar idioma</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Campo etiqueta="Idioma" id="idioma" type="text" valor={idioma} cambiar={setIdioma} placeholder="Inglés" />
          <Selector etiqueta="Lectura" id="lectura" valor={lectura} cambiar={setLectura} opciones={niveles} vacia="Elige un nivel" />
          <Selector etiqueta="Escritura" id="escritura" valor={escritura} cambiar={setEscritura} opciones={niveles} vacia="Elige un nivel" />
          <Selector etiqueta="Conversación" id="conversacion" valor={conversacion} cambiar={setConversacion} opciones={niveles} vacia="Elige un nivel" />
        </div>
        {lugar === "formulario" && <Avisos error={error} exito={exito} />}
        <Boton texto={guardando && lugar === "formulario" ? "Agregando..." : "Agregar idioma"} tipo="primario" type="submit" disabled={guardando} />
      </form>
    </section>
  )
}

export default SeccionIdiomas
