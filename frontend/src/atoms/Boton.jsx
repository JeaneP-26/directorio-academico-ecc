const colores = {
  primario: "border-vino bg-vino text-white enabled:hover:bg-vino/90",
  secundario: "border-vino bg-white text-vino enabled:hover:bg-vino-claro",
  dorado: "border-dorado bg-dorado text-azul enabled:hover:bg-dorado/90",
}

function Boton({ texto, tipo, alHacerClic, type = "button", disabled }) {
  return (
    <button
      type={type}
      className={"px-6 py-3 rounded-lg border-2 leading-tight cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul disabled:opacity-50 disabled:cursor-not-allowed " + colores[tipo]}
      onClick={alHacerClic}
      disabled={disabled}
    >
      {texto}
    </button>
  )
}

export default Boton
