export const secciones = [
  { id: "personal", nombre: "Información personal" },
  { id: "formacion", nombre: "Formación académica" },
  { id: "idiomas", nombre: "Idiomas" },
  { id: "areas", nombre: "Áreas de conocimiento" },
  { id: "produccion", nombre: "Producción científica" },
  { id: "redes", nombre: "Redes académicas" },
]

export function revisarSecciones(perfil) {
  const redes = perfil.orcid + perfil.scholar + perfil.scopus + perfil.researchgate + perfil.linkedin

  return {
    personal: perfil.biografia.trim() !== "",
    formacion: perfil.formaciones.length > 0,
    idiomas: perfil.idiomas.length > 0,
    areas: perfil.area_id !== null,
    produccion: perfil.producciones.length > 0,
    redes: redes.trim() !== "",
  }
}
