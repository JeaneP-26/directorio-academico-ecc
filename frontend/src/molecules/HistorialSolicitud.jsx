import Etiqueta from '../atoms/Etiqueta.jsx'

const colores = {
  Pendiente: "dorado",
  Aprobado: "exito",
  Devuelto: "azul",
  Rechazado: "error",
}

function HistorialSolicitud({ historial, titulo = "Historial de tu solicitud" }) {
  if (historial.length === 0) {
    return null
  }

  const registros = [...historial].reverse()

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <ol className="flex flex-col gap-4">
        {registros.map((registro) => (
          <li key={registro.id} className="flex flex-col items-start gap-2 border-l-2 border-borde pl-4">
            <time className="text-sm text-texto-suave" dateTime={registro.fecha}>{registro.fecha}</time>
            <Etiqueta texto={registro.estado} color={colores[registro.estado]} />
            {registro.comentario !== "" && <p className="w-full wrap-break-word">{registro.comentario}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HistorialSolicitud
