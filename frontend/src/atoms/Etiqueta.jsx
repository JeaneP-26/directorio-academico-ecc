const colores = {
  vino: "bg-vino-claro text-vino",
  dorado: "bg-dorado-claro text-vino",
  azul: "bg-azul-claro text-azul",
  exito: "bg-exito-claro text-exito",
  error: "bg-error-claro text-error",
  gris: "bg-borde text-texto",
}

function Etiqueta({ texto, color }) {
  return <span className={"inline-block px-3 py-1 rounded-full text-sm leading-tight " + colores[color]}>{texto}</span>
}

export default Etiqueta
