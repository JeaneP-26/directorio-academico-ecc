import { useState } from 'react'
import Boton from '../atoms/Boton.jsx'
import BotonEliminar from '../atoms/BotonEliminar.jsx'
import Avisos from './Avisos.jsx'
import Campo from './Campo.jsx'

function ListaTextos({ titulo, etiqueta, ruta, lista, agregar, borrar, guardando, error, mostrarError, exito, activar }) {
  const [texto, setTexto] = useState("")

  function enviar(evento) {
    evento.preventDefault()
    activar(ruta)

    if (texto.trim() === "") {
      mostrarError("Escribe algo antes de agregar")
      return
    }

    agregar(ruta, { nombre: texto.trim() }, () => setTexto(""))
  }

  function eliminar(id) {
    activar(ruta)
    borrar(ruta, id)
  }

  return (
    <div className="flex flex-col gap-4 border-t border-borde pt-6">
      <h3 className="text-lg font-bold">{titulo}</h3>

      {lista.length === 0 ? (
        <p className="text-texto-suave">Sin información registrada.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {lista.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-4 rounded-lg bg-fondo px-4 py-3">
              <span className="min-w-0 wrap-break-word">{item.nombre}</span>
              <BotonEliminar nombre={item.nombre} alHacerClic={() => eliminar(item.id)} disabled={guardando} />
            </li>
          ))}
        </ul>
      )}

      <form className="flex flex-col gap-4" onSubmit={enviar} noValidate>
        <Campo etiqueta={etiqueta} id={ruta} type="text" valor={texto} cambiar={setTexto} />
        <Avisos error={error} exito={exito} />
        <Boton texto="Agregar" tipo="secundario" type="submit" disabled={guardando} />
      </form>
    </div>
  )
}

export default ListaTextos
