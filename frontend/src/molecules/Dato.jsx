function Dato({ titulo, textos }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-bold">{titulo}</dt>
      {textos.length === 0 && <dd className="text-texto-suave">Sin información registrada.</dd>}
      {textos.map((texto) => (
        <dd key={texto} className="wrap-break-word">{texto}</dd>
      ))}
    </div>
  )
}

export default Dato
