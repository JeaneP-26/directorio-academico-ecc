function Campo({ etiqueta, id, type, valor, cambiar, placeholder, autoComplete, ayuda }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id}>{etiqueta}</label>
      <input
        id={id}
        type={type}
        className="w-full rounded-lg border border-texto-suave bg-white px-4 py-3 focus-visible:outline-3 focus-visible:outline-azul"
        value={valor}
        onChange={(evento) => cambiar(evento.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={ayuda ? id + "-ayuda" : undefined}
      />
      {ayuda && <p id={id + "-ayuda"} className="text-sm text-texto-suave">{ayuda}</p>}
    </div>
  )
}

export default Campo
