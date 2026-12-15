import Logo from './atoms/Logo.jsx'
import Boton from './atoms/Boton.jsx'
import Avatar from './atoms/Avatar.jsx'
import Etiqueta from './atoms/Etiqueta.jsx'
import Mensaje from './atoms/Mensaje.jsx'

function App() {
  return (
    <main className="flex min-h-screen flex-col gap-10 bg-fondo p-8 text-texto">
      <h1 className="text-3xl font-bold">Muestrario de componentes</h1>

      <section className="flex flex-col items-start gap-4">
        <h2 className="text-2xl font-bold">Logo</h2>
        <Logo ir={() => console.log("inicio")} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Boton</h2>
        <ul className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <li><Boton texto="Primario" tipo="primario" /></li>
          <li><Boton texto="Secundario" tipo="secundario" /></li>
          <li><Boton texto="Dorado" tipo="dorado" /></li>
          <li><Boton texto="Deshabilitado" tipo="primario" disabled={true} /></li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Avatar</h2>
        <ul className="flex items-center gap-4">
          <li><Avatar nombres="María" apellidos="Cevallos" foto="" tamano="chico" /></li>
          <li><Avatar nombres="María" apellidos="Cevallos" foto="" tamano="grande" /></li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Etiqueta</h2>
        <ul className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <li><Etiqueta texto="Dorado" color="dorado" /></li>
          <li><Etiqueta texto="Azul" color="azul" /></li>
          <li><Etiqueta texto="Éxito" color="exito" /></li>
          <li><Etiqueta texto="Error" color="error" /></li>
          <li><Etiqueta texto="Gris" color="gris" /></li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Mensaje</h2>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Mensaje texto="Cargando perfiles..." tipo="cargando" />
          <Mensaje texto="No se pudo conectar con el servidor" tipo="error" />
          <Mensaje texto="Tu perfil fue guardado" tipo="exito" />
        </div>
      </section>
    </main>
  )
}

export default App
