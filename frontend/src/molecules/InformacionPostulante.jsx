import Avatar from '../atoms/Avatar.jsx'
import Dato from './Dato.jsx'
import HistorialSolicitud from './HistorialSolicitud.jsx'
import { revisarSecciones } from '../secciones.js'

const requisitos = [
  { id: "personal", texto: "Biografía" },
  { id: "formacion", texto: "Al menos una formación académica" },
  { id: "idiomas", texto: "Al menos un idioma" },
  { id: "areas", texto: "Área principal" },
  { id: "produccion", texto: "Al menos una producción científica" },
  { id: "redes", texto: "Al menos una red académica" },
]

const tipos = ["Artículo científico", "Libro", "Capítulo de libro", "Patente", "Proyecto de investigación", "Dirección de tesis"]

function InformacionPostulante({ perfil }) {
  const completas = revisarSecciones(perfil)

  const areas = perfil.area === "" ? [] : [perfil.area]
  const formaciones = perfil.formaciones.map((formacion) => formacion.titulo + " (" + formacion.nivel + ")")
  const idiomas = perfil.idiomas.map((idioma) => (
    idioma.idioma + ": lectura " + idioma.lectura + ", escritura " + idioma.escritura + ", conversación " + idioma.conversacion
  ))
  const lineas = perfil.lineas.map((linea) => linea.nombre)

  const redes = [
    { nombre: "ORCID", enlace: perfil.orcid },
    { nombre: "Google Scholar", enlace: perfil.scholar },
    { nombre: "Scopus", enlace: perfil.scopus },
    { nombre: "ResearchGate", enlace: perfil.researchgate },
    { nombre: "LinkedIn", enlace: perfil.linkedin },
  ].filter((red) => red.enlace !== "")

  const producciones = []
  if (perfil.producciones.length > 0) {
    producciones.push("Total: " + perfil.producciones.length)
  }
  for (const tipo of tipos) {
    const cantidad = perfil.producciones.filter((produccion) => produccion.tipo === tipo).length
    if (cantidad > 0) {
      producciones.push(tipo + ": " + cantidad)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Avatar nombres={perfil.nombres} apellidos={perfil.apellidos} foto={perfil.foto} tamano="mediano" />
        <div className="min-w-0">
          <h3 className="text-xl leading-tight font-bold wrap-break-word text-azul">{perfil.nombres} {perfil.apellidos}</h3>
          <p className="wrap-break-word">{perfil.tipo} · {perfil.institucion}</p>
          <p className="wrap-break-word text-texto-suave">{perfil.ciudad}, {perfil.pais}</p>
        </div>
      </div>

      {perfil.biografia.trim() === "" ? (
        <p className="text-texto-suave">Sin biografía</p>
      ) : (
        <p className="wrap-break-word whitespace-pre-line">{perfil.biografia}</p>
      )}

      <dl className="grid gap-4 border-t border-borde pt-6 md:grid-cols-2">
        <Dato titulo="Área principal" textos={areas} />
        <Dato titulo="Formación" textos={formaciones} />
        <Dato titulo="Idiomas" textos={idiomas} />
        <Dato titulo="Producción científica" textos={producciones} />
        <Dato titulo="Líneas de investigación" textos={lineas} />
        <div className="flex flex-col items-start gap-1">
          <dt className="font-bold">Redes académicas</dt>
          {redes.length === 0 && <dd className="text-texto-suave">Sin redes registradas</dd>}
          {redes.map((red) => (
            <dd key={red.nombre}>
              <a
                href={red.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="text-vino underline focus-visible:outline-3 focus-visible:outline-azul"
              >
                {red.nombre}
              </a>
            </dd>
          ))}
        </div>
      </dl>

      <div className="flex flex-col gap-3 border-t border-borde pt-6">
        <h3 className="text-lg font-bold">Verificación del perfil</h3>
        <ul className="grid gap-2 md:grid-cols-2">
          {requisitos.map((requisito) => (
            <li key={requisito.id} className="flex items-start gap-2">
              {completas[requisito.id] ? (
                <span className="w-4 shrink-0 text-center font-bold text-exito">
                  <span aria-hidden="true">✓</span>
                  <span className="sr-only">Cumple:</span>
                </span>
              ) : (
                <span className="w-4 shrink-0 text-center font-bold text-error">
                  <span aria-hidden="true">!</span>
                  <span className="sr-only">Falta:</span>
                </span>
              )}
              {requisito.texto}
            </li>
          ))}
        </ul>
      </div>

      <HistorialSolicitud historial={perfil.historial} titulo="Historial del postulante" />
    </div>
  )
}

export default InformacionPostulante
