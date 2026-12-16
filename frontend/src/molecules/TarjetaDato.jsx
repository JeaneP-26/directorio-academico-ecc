const colores = {
  vino: "text-vino",
  exito: "text-exito",
  azul: "text-azul",
  error: "text-error",
}

function TarjetaDato({ numero, texto, color }) {
  return (
    <article className="flex h-full flex-col gap-1 rounded-2xl border border-borde bg-white p-4 md:p-6">
      <p className={"text-4xl leading-tight font-bold " + colores[color]}>{numero}</p>
      <p className="text-texto-suave">{texto}</p>
    </article>
  )
}

export default TarjetaDato
