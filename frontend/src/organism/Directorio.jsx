import { useEffect, useState } from 'react'
import API from '../api.js'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Campo from '../molecules/Campo.jsx'
import Filtro from '../molecules/Filtro.jsx'
import TarjetaPerfil from '../molecules/TarjetaPerfil.jsx'
import TarjetaSkeleton from '../molecules/TarjetaSkeleton.jsx'

const skeletons = [1, 2, 3, 4, 5, 6]

function crearOpciones(lista) {
  return lista.map((texto) => ({ valor: texto, texto: texto }))
}

function Directorio({ verPerfil }) {
  const [texto, setTexto] = useState("")
  const [area, setArea] = useState("")
  const [subarea, setSubarea] = useState("")
  const [formacion, setFormacion] = useState("")
  const [nivel, setNivel] = useState("")
  const [idioma, setIdioma] = useState("")
  const [pais, setPais] = useState("")
  const [produccion, setProduccion] = useState("")
  const [palabra, setPalabra] = useState("")

  const [areas, setAreas] = useState([])
  const [niveles, setNiveles] = useState([])
  const [idiomas, setIdiomas] = useState([])
  const [paises, setPaises] = useState([])
  const [producciones, setProducciones] = useState([])

  const [perfiles, setPerfiles] = useState([])
  const [total, setTotal] = useState(0)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)

  function traerPerfiles(url) {
    setCargando(true)
    setError("")
    fetch(url)
      .then((respuesta) => respuesta.json())
      .then((data) => {
        setPerfiles(data.perfiles)
        setTotal(data.total)
        setCargando(false)
      })
      .catch((error) => {
        console.error(error)
        setError("No se pudo conectar con la API. ¿Está prendida?")
        setCargando(false)
      })
  }

  function buscar() {
    let areaId = 0
    if (area !== "") {
      areaId = area
    }

    const url = API + "/directorio/?texto=" + encodeURIComponent(texto.trim())
      + "&area_id=" + areaId
      + "&subarea=" + encodeURIComponent(subarea.trim())
      + "&formacion=" + encodeURIComponent(formacion.trim())
      + "&nivel=" + encodeURIComponent(nivel)
      + "&idioma=" + encodeURIComponent(idioma)
      + "&pais=" + encodeURIComponent(pais)
      + "&produccion=" + encodeURIComponent(produccion)
      + "&palabra=" + encodeURIComponent(palabra.trim())

    traerPerfiles(url)
  }

  function enviar(evento) {
    evento.preventDefault()
    buscar()
  }

  function limpiar() {
    setTexto("")
    setArea("")
    setSubarea("")
    setFormacion("")
    setNivel("")
    setIdioma("")
    setPais("")
    setProduccion("")
    setPalabra("")
    traerPerfiles(API + "/directorio/")
  }

  useEffect(() => {
    buscar()
  }, [])

  useEffect(() => {
    fetch(API + "/directorio/opciones")
      .then((respuesta) => respuesta.json())
      .then((data) => {
        setAreas(data.areas)
        setNiveles(data.niveles)
        setIdiomas(data.idiomas)
        setPaises(data.paises)
        setProducciones(data.producciones)
      })
      .catch((error) => console.error(error))
  }, [])

  const opcionesAreas = areas.map((area) => ({ valor: area.id, texto: area.nombre }))

  let titulo = total + " perfiles encontrados"
  if (total === 1) {
    titulo = "1 perfil encontrado"
  }
  if (cargando) {
    titulo = "Buscando perfiles..."
  }
  if (error !== "") {
    titulo = "Resultados"
  }

  return (
    <main className="w-full flex-1">
      <section className="bg-vino text-white">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-6 py-10 md:py-16">
          <p className="text-sm text-dorado">DIRECTORIO ACADÉMICO ECC</p>
          <h1 className="text-3xl leading-tight font-bold md:text-5xl">Encuentra al experto que necesitas</h1>
          <p className="max-w-[720px] text-lg">
            Busca docentes, investigadores, estudiantes y graduados por su área de conocimiento, formación, idiomas o líneas de investigación.
          </p>
          <form role="search" className="flex max-w-[800px] flex-col gap-3 sm:flex-row" onSubmit={enviar}>
            <label htmlFor="texto" className="sr-only">Buscar por nombre, institución o país</label>
            <input
              id="texto"
              type="search"
              className="w-full min-w-0 flex-1 rounded-lg border border-white bg-white px-4 py-3 text-texto focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-dorado"
              value={texto}
              onChange={(evento) => setTexto(evento.target.value)}
              placeholder="Nombre, institución o país"
            />
            <Boton texto="Buscar" tipo="dorado" type="submit" disabled={cargando} />
          </form>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-6 py-8 lg:flex-row lg:items-start lg:gap-8">
        <aside className="w-full lg:w-[300px] lg:shrink-0">
          <button
            type="button"
            className="w-full cursor-pointer rounded-lg border-2 border-vino bg-white px-6 py-3 leading-tight text-vino focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul lg:hidden"
            aria-expanded={filtrosAbiertos}
            aria-controls="filtros"
            onClick={() => setFiltrosAbiertos(!filtrosAbiertos)}
          >
            Filtros
          </button>

          <div id="filtros" className={filtrosAbiertos ? "mt-4 block lg:mt-0" : "hidden lg:block"}>
            <form className="flex flex-col gap-4 rounded-2xl border border-borde bg-white p-6" onSubmit={enviar}>
              <h2 className="text-xl font-bold">Filtrar expertos</h2>
              <Filtro etiqueta="Área de conocimiento" id="area" valor={area} cambiar={setArea} opciones={opcionesAreas} />
              <Campo etiqueta="Subárea" id="subarea" type="text" valor={subarea} cambiar={setSubarea} placeholder="Robótica" />
              <Campo etiqueta="Formación (título)" id="formacion" type="text" valor={formacion} cambiar={setFormacion} placeholder="Ingeniería" />
              <Filtro etiqueta="Nivel académico" id="nivel" valor={nivel} cambiar={setNivel} opciones={crearOpciones(niveles)} />
              <Filtro etiqueta="Idioma" id="idioma" valor={idioma} cambiar={setIdioma} opciones={crearOpciones(idiomas)} />
              <Filtro etiqueta="País" id="pais" valor={pais} cambiar={setPais} opciones={crearOpciones(paises)} />
              <Filtro etiqueta="Producción científica" id="produccion" valor={produccion} cambiar={setProduccion} opciones={crearOpciones(producciones)} />
              <Campo etiqueta="Palabras clave" id="palabra" type="text" valor={palabra} cambiar={setPalabra} placeholder="redes neuronales" />

              <Boton texto="Aplicar filtros" tipo="primario" type="submit" disabled={cargando} />
              <button
                type="button"
                className="cursor-pointer self-center text-vino underline focus-visible:outline-3 focus-visible:outline-azul disabled:cursor-not-allowed disabled:opacity-50"
                onClick={limpiar}
                disabled={cargando}
              >
                Limpiar filtros
              </button>
            </form>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col gap-6">
          <h2 className="text-2xl font-bold" aria-live="polite">{titulo}</h2>

          {error !== "" && <Mensaje texto={error} tipo="error" />}

          {cargando && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {skeletons.map((numero) => (
                <TarjetaSkeleton key={numero} />
              ))}
            </div>
          )}

          {!cargando && error === "" && total === 0 && <p>No se encontraron perfiles con esos filtros.</p>}

          {!cargando && error === "" && total > 0 && (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {perfiles.map((perfil) => (
                <li key={perfil.id}>
                  <TarjetaPerfil perfil={perfil} verPerfil={verPerfil} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default Directorio
