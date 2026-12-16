import Mensaje from '../atoms/Mensaje.jsx'

function Avisos({ error, exito }) {
  return (
    <>
      {error !== "" && <Mensaje texto={error} tipo="error" />}
      <div role="status">{exito !== "" && <Mensaje texto={exito} tipo="exito" />}</div>
    </>
  )
}

export default Avisos
