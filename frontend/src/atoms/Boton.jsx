const colores = {
  primario: "border-vino bg-vino text-white enabled:hover:bg-vino/90",
  secundario: "border-vino bg-white text-vino enabled:hover:bg-vino-claro",
  dorado: "border-dorado bg-dorado text-azul enabled:hover:bg-dorado/90",
  exito: "border-exito bg-exito text-white enabled:hover:bg-exito/90",
  peligro: "border-error bg-white text-error enabled:hover:bg-error-claro",
}

function Boton({ texto, tipo, alHacerClic, type = "button", disabled, descripcion }) {
  return (
    <button
      type={type}
      className={"px-6 py-3 rounded-lg border-2 leading-tight cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul disabled:opacity-50 disabled:cursor-not-allowed " + colores[tipo]}
      onClick={alHacerClic}
      disabled={disabled}
      aria-label={descripcion}
    >
      {texto}
    </button>
  )
}

export default Boton
