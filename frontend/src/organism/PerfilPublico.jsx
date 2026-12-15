import { useEffect, useState } from 'react'
import API from '../api.js'
import Avatar from '../atoms/Avatar.jsx'
import Boton from '../atoms/Boton.jsx'
import Etiqueta from '../atoms/Etiqueta.jsx'
import Mensaje from '../atoms/Mensaje.jsx'

const claseBloque = "flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6"

function PerfilPublico({ perfilId, setPantalla }) {
  const [perfil, setPerfil] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    window.scrollTo(0, 0)
    setPerfil(null)
    setError("")
    fetch(API + "/directorio/" + perfilId)
      .then((respuesta) => respuesta.json())
      .then((data) => {
        if (data.detail) {
          setError(data.detail)
        } else {
          setPerfil(data)
        }
      })
      .catch((error) => {
        console.error(error)
        setError("No se pudo conectar con la API. ¿Está prendida?")
      })
  }, [perfilId])

  function volver() {
    setPantalla("inicio")
  }

  if (error !== "") {
    return (
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-start gap-6 p-6">
        <Mensaje texto={error} tipo="error" />
        <Boton texto="Volver al directorio" tipo="secundario" alHacerClic={volver} />
      </main>
    )
  }

  if (perfil === null) {
    return (
      <main className="mx-auto w-full max-w-[1280px] flex-1 p-6">
        <p className="sr-only" role="status">Cargando perfil...</p>
        <div className="flex animate-pulse flex-col gap-6" aria-hidden="true">
          <div className="h-6 w-1/2 rounded bg-borde"></div>
          <div className="h-60 w-full rounded-2xl bg-borde"></div>
          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="h-80 w-full rounded-2xl bg-borde lg:flex-1"></div>
            <div className="h-80 w-full rounded-2xl bg-borde lg:w-[400px]"></div>
          </div>
        </div>
      </main>
    )
  }

  const nombre = perfil.nombres + " " + perfil.apellidos

  const redes = [
    { nombre: "ORCID", enlace: perfil.orcid },
    { nombre: "Google Scholar", enlace: perfil.scholar },
    { nombre: "Scopus", enlace: perfil.scopus },
    { nombre: "ResearchGate", enlace: perfil.researchgate },
    { nombre: "LinkedIn", enlace: perfil.linkedin },
  ].filter((red) => red.enlace !== "")

  const subareas = perfil.subareas
    .split(",")
    .map((subarea) => subarea.trim())
    .filter((subarea) => subarea !== "")

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-6 p-6">
      <nav aria-label="Ruta">
        <ol className="flex items-center gap-2">
          <li>
            <button
              type="button"
              className="cursor-pointer text-vino underline focus-visible:outline-3 focus-visible:outline-azul"
              onClick={volver}
            >
              Directorio
            </button>
          </li>
          <li aria-hidden="true">›</li>
          <li className="min-w-0 wrap-break-word text-texto-suave" aria-current="page">{nombre}</li>
        </ol>
      </nav>

      <header className="flex flex-col items-start gap-6 rounded-2xl border border-borde bg-white p-6 md:flex-row md:p-8">
        <div className="shrink-0">
          <Avatar nombres={perfil.nombres} apellidos={perfil.apellidos} foto={perfil.foto} tamano="grande" />
        </div>

        <div className="flex w-full min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-2">
            <Etiqueta texto="Perfil verificado ✓" color="exito" />
            <Etiqueta texto={perfil.tipo} color="azul" />
          </div>
          <h1 className="text-3xl leading-tight font-bold wrap-break-word text-azul md:text-4xl">{nombre}</h1>
          <p className="text-lg wrap-break-word">{perfil.cargo} · {perfil.institucion}</p>
          <p className="wrap-break-word text-texto-suave">{perfil.ciudad}, {perfil.pais}</p>

          {redes.length > 0 && (
            <>
              <h2 className="mt-2 font-bold">Redes académicas</h2>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {redes.map((red) => (
                  <li key={red.nombre}>
                    <a
                      href={red.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full items-center justify-center rounded-lg border border-azul px-2 py-2 text-center text-sm text-azul hover:bg-azul-claro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul"
                      aria-label={"Abrir " + red.nombre + " en otra pestaña"}
                    >
                      {red.nombre} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="shrink-0">
          <Boton texto="Volver al directorio" tipo="secundario" alHacerClic={volver} />
        </div>
      </header>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex w-full min-w-0 flex-col gap-6 lg:flex-1">
          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Biografía</h2>
            {perfil.biografia === "" ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <p className="wrap-break-word whitespace-pre-line">{perfil.biografia}</p>
            )}
          </section>

          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Formación académica</h2>
            {perfil.formaciones.length === 0 ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <ul className="flex flex-col gap-6">
                {perfil.formaciones.map((formacion) => (
                  <li key={formacion.id} className="flex gap-4">
                    <p className="w-16 shrink-0 text-2xl leading-tight font-bold text-vino">{formacion.anio}</p>
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                      <h3 className="w-full text-lg leading-tight font-bold wrap-break-word text-azul">{formacion.titulo}</h3>
                      <Etiqueta texto={formacion.nivel} color="dorado" />
                      <p className="w-full wrap-break-word text-texto-suave">{formacion.universidad} · {formacion.pais}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Producción científica</h2>
            {perfil.producciones.length === 0 ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <ul className="flex flex-col gap-6">
                {perfil.producciones.map((produccion) => (
                  <li key={produccion.id} className="flex flex-col items-start gap-2">
                    <Etiqueta texto={produccion.tipo} color="azul" />
                    <h3 className="w-full text-lg leading-tight font-bold wrap-break-word">{produccion.titulo}</h3>
                    <p className="w-full wrap-break-word text-texto-suave">{produccion.detalle} · {produccion.anio}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="flex w-full min-w-0 flex-col gap-6 lg:w-[400px] lg:shrink-0">
          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Áreas de conocimiento</h2>

            <div className="flex flex-col items-start gap-2">
              <h3 className="font-bold">Área principal</h3>
              {perfil.area === "" ? (
                <p className="text-texto-suave">Sin información registrada.</p>
              ) : (
                <Etiqueta texto={perfil.area} color="dorado" />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold">Subáreas</h3>
              {subareas.length === 0 ? (
                <p className="text-texto-suave">Sin información registrada.</p>
              ) : (
                <ul>
                  {subareas.map((subarea) => (
                    <li key={subarea} className="mr-2 mb-2 inline-block">
                      <Etiqueta texto={subarea} color="gris" />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-bold">Palabras clave</h3>
              {perfil.palabras_clave === "" ? (
                <p className="text-texto-suave">Sin información registrada.</p>
              ) : (
                <p className="wrap-break-word">{perfil.palabras_clave}</p>
              )}
            </div>
          </section>

          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Líneas de investigación</h2>
            {perfil.lineas.length === 0 ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {perfil.lineas.map((linea) => (
                  <li key={linea.id} className="flex items-start gap-3">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-dorado" aria-hidden="true"></span>
                    <span className="min-w-0 wrap-break-word">{linea.nombre}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Idiomas</h2>
            {perfil.idiomas.length === 0 ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Nivel de lectura, escritura y conversación en cada idioma</caption>
                  <thead>
                    <tr className="border-b border-borde">
                      <th scope="col" className="py-2 pr-2">Idioma</th>
                      <th scope="col" className="py-2 pr-2">Lectura</th>
                      <th scope="col" className="py-2 pr-2">Escritura</th>
                      <th scope="col" className="py-2">Conversación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {perfil.idiomas.map((idioma) => (
                      <tr key={idioma.id} className="border-b border-borde last:border-b-0">
                        <td className="py-2 pr-2 font-bold">{idioma.idioma}</td>
                        <td className="py-2 pr-2">{idioma.lectura}</td>
                        <td className="py-2 pr-2">{idioma.escritura}</td>
                        <td className="py-2">{idioma.conversacion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className={claseBloque}>
            <h2 className="text-xl font-bold">Competencias y certificaciones</h2>
            {perfil.competencias.length === 0 ? (
              <p className="text-texto-suave">Sin información registrada.</p>
            ) : (
              <ul>
                {perfil.competencias.map((competencia) => (
                  <li key={competencia.id} className="mr-2 mb-2 inline-block">
                    <Etiqueta texto={competencia.nombre} color="gris" />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </main>
  )
}

export default PerfilPublico
