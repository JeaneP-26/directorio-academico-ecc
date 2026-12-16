import { useState } from 'react'
import AdminAreas from './AdminAreas.jsx'
import AdminAuditoria from './AdminAuditoria.jsx'
import AdminPerfiles from './AdminPerfiles.jsx'
import AdminResumen from './AdminResumen.jsx'
import AdminUsuarios from './AdminUsuarios.jsx'

const pestanas = ["Resumen", "Usuarios", "Áreas", "Perfiles", "Auditoría"]

function PanelAdmin({ usuario, cerrarSesion }) {
  const [pestana, setPestana] = useState("Resumen")

  function clasePestana(opcion) {
    if (opcion === pestana) {
      return "border-vino font-bold text-vino"
    }
    return "border-transparent text-texto hover:text-vino"
  }

  let contenido = <AdminResumen usuario={usuario} cerrarSesion={cerrarSesion} />
  if (pestana === "Usuarios") {
    contenido = <AdminUsuarios usuario={usuario} cerrarSesion={cerrarSesion} />
  }
  if (pestana === "Áreas") {
    contenido = <AdminAreas usuario={usuario} cerrarSesion={cerrarSesion} />
  }
  if (pestana === "Perfiles") {
    contenido = <AdminPerfiles usuario={usuario} cerrarSesion={cerrarSesion} />
  }
  if (pestana === "Auditoría") {
    contenido = <AdminAuditoria usuario={usuario} cerrarSesion={cerrarSesion} />
  }

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Panel de administración</h1>
        <p className="text-texto-suave">Gestiona usuarios, áreas y perfiles del directorio.</p>
      </header>

      <nav className="overflow-x-auto border-b border-borde" aria-label="Secciones de administración">
        <ul className="flex gap-2">
          {pestanas.map((opcion) => (
            <li key={opcion}>
              <button
                type="button"
                className={"cursor-pointer border-b-4 px-4 py-3 whitespace-nowrap focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-azul " + clasePestana(opcion)}
                aria-current={opcion === pestana ? "page" : undefined}
                onClick={() => setPestana(opcion)}
              >
                {opcion}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {contenido}
    </main>
  )
}

export default PanelAdmin
