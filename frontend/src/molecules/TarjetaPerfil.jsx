import Avatar from '../atoms/Avatar.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'

function TarjetaPerfil({ perfil, verPerfil }) {
  const nombre = perfil.nombres + " " + perfil.apellidos

  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-borde bg-white p-6">
      <div className="flex items-center gap-4">
        <Avatar nombres={perfil.nombres} apellidos={perfil.apellidos} foto={perfil.foto} tamano="mediano" />
        <div className="min-w-0">
          <h3 className="text-xl leading-tight font-bold wrap-break-word text-azul">{nombre}</h3>
          <p className="wrap-break-word text-texto-suave">{perfil.cargo}</p>
        </div>
      </div>

      <p className="wrap-break-word">
        <strong>Institución:</strong> {perfil.institucion}, {perfil.pais}
      </p>

      {perfil.area !== "" && (
        <p>
          <Etiqueta texto={perfil.area} color="dorado" />
        </p>
      )}

      <p className="wrap-break-word">
        <strong>Idiomas:</strong> {perfil.idiomas.join(" · ")}
      </p>

      <hr className="mt-auto border-borde" />

      <button
        type="button"
        className="cursor-pointer self-start text-left text-vino hover:underline focus-visible:outline-3 focus-visible:outline-azul"
        aria-label={"Ver perfil completo de " + nombre}
        onClick={() => verPerfil(perfil.id)}
      >
        Ver perfil completo →
      </button>
    </article>
  )
}

export default TarjetaPerfil
