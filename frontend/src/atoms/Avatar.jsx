const tamanos = {
  chico: "size-10 text-base",
  mediano: "size-16 shrink-0 text-2xl",
  grande: "size-30 border-4 border-dorado text-[40px]",
}

function Avatar({ nombres, apellidos, foto, tamano }) {
  const clase = "inline-flex items-center justify-center rounded-full bg-azul text-white object-cover " + tamanos[tamano]

  if (foto) {
    return <img className={clase} src={foto} alt={"Foto de " + nombres} />
  }

  const iniciales = nombres.charAt(0) + apellidos.charAt(0)

  return <span className={clase}>{iniciales.toUpperCase()}</span>
}

export default Avatar
