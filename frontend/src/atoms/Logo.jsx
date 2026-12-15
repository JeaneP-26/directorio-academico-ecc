function Logo({ ir }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-3 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-azul"
      onClick={() => ir()}
    >
      <img className="h-12 w-auto" src="/assets/logo-uide.svg" alt="UIDE" />
      <span className="h-10 w-0.5 bg-dorado"></span>
      <span className="text-left text-lg leading-tight text-azul">
        <span className="block">Directorio</span>
        <span className="block">Académico ECC</span>
      </span>
    </button>
  )
}

export default Logo
