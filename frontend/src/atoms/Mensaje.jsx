const colores = {
  cargando: "text-texto-suave",
  error: "bg-error-claro text-error",
  exito: "bg-exito-claro text-exito",
}

function Mensaje({ texto, tipo }) {
  return (
    <p className={"px-4 py-3 rounded-lg leading-tight " + colores[tipo]} role={tipo === "error" ? "alert" : undefined}>
      {texto}
    </p>
  )
}

export default Mensaje
