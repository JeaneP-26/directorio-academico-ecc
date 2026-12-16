function Filtro({ etiqueta, id, valor, cambiar, opciones, vacia = "Todos" }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id}>{etiqueta}</label>
      <select
        id={id}
        className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
        value={valor}
        onChange={(evento) => cambiar(evento.target.value)}
      >
        <option value="">{vacia}</option>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
        ))}
      </select>
    </div>
  )
}

export default Filtro
