import { useState } from 'react'
import Boton from '../atoms/Boton.jsx'
import Mensaje from '../atoms/Mensaje.jsx'
import Campo from '../molecules/Campo.jsx'

function SeccionRedes({ perfil, guardar, guardando, error, mostrarError, exito }) {
  const [orcid, setOrcid] = useState(perfil.orcid)
  const [scholar, setScholar] = useState(perfil.scholar)
  const [scopus, setScopus] = useState(perfil.scopus)
  const [researchgate, setResearchgate] = useState(perfil.researchgate)
  const [linkedin, setLinkedin] = useState(perfil.linkedin)

  function enviar(evento) {
    evento.preventDefault()

    const enlaces = [orcid, scholar, scopus, researchgate, linkedin]
    for (const enlace of enlaces) {
      if (enlace.trim() !== "" && !enlace.trim().startsWith("https://")) {
        mostrarError("Los enlaces deben empezar con https://")
        return
      }
    }

    guardar({
      orcid: orcid.trim(),
      scholar: scholar.trim(),
      scopus: scopus.trim(),
      researchgate: researchgate.trim(),
      linkedin: linkedin.trim(),
    })
  }

  return (
    <section className="rounded-2xl border border-borde bg-white p-6">
      <form className="flex flex-col gap-6" onSubmit={enviar} noValidate>
        <h2 className="text-xl font-bold">Redes académicas</h2>

        <Campo etiqueta="ORCID" id="orcid" type="url" valor={orcid} cambiar={setOrcid} placeholder="https://..." />
        <Campo etiqueta="Google Scholar" id="scholar" type="url" valor={scholar} cambiar={setScholar} placeholder="https://..." />
        <Campo etiqueta="Scopus Author ID" id="scopus" type="url" valor={scopus} cambiar={setScopus} placeholder="https://..." />
        <Campo etiqueta="ResearchGate" id="researchgate" type="url" valor={researchgate} cambiar={setResearchgate} placeholder="https://..." />
        <Campo etiqueta="LinkedIn" id="linkedin" type="url" valor={linkedin} cambiar={setLinkedin} placeholder="https://..." />

        {error !== "" && <Mensaje texto={error} tipo="error" />}
        <div role="status">{exito !== "" && <Mensaje texto={exito} tipo="exito" />}</div>

        <Boton texto={guardando ? "Guardando..." : "Guardar cambios"} tipo="primario" type="submit" disabled={guardando} />
      </form>
    </section>
  )
}

export default SeccionRedes
