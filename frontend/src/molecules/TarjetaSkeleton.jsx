function TarjetaSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col gap-4 rounded-2xl border border-borde bg-white p-6" aria-hidden="true">
      <div className="flex items-center gap-4">
        <div className="size-16 shrink-0 rounded-full bg-borde"></div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-5 w-full rounded bg-borde"></div>
          <div className="h-4 w-2/3 rounded bg-borde"></div>
        </div>
      </div>
      <div className="h-12 w-full rounded bg-borde"></div>
      <div className="h-7 w-1/2 rounded-full bg-borde"></div>
      <div className="h-6 w-3/4 rounded bg-borde"></div>
      <div className="mt-auto h-px w-full bg-borde"></div>
      <div className="h-6 w-2/3 rounded bg-borde"></div>
    </div>
  )
}

export default TarjetaSkeleton
