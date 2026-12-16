function BotonEliminar({ nombre, alHacerClic, disabled }) {
  return (
    <button
      type="button"
      className="shrink-0 cursor-pointer text-error underline focus-visible:outline-3 focus-visible:outline-azul disabled:cursor-not-allowed disabled:opacity-50"
      aria-label={"Eliminar " + nombre}
      onClick={alHacerClic}
      disabled={disabled}
    >
      Eliminar
    </button>
  )
}

export default BotonEliminar
