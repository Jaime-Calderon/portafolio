/** Ilustración decorativa hecha con CSS: un navegador y un teléfono (web + móvil). */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-md lg:block">
      <div className="relative aspect-[5/4]">
        <div className="absolute inset-10 rounded-[2rem] bg-brand opacity-25 blur-3xl dark:opacity-40" />

        {/* Navegador */}
        <div className="absolute top-0 left-0 w-[88%] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-violet-950/15">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="size-2.5 rounded-full bg-violet-400/80" />
            <span className="size-2.5 rounded-full bg-indigo-400/80" />
            <span className="size-2.5 rounded-full bg-blue-400/80" />
            <span className="ml-3 h-5 flex-1 rounded-md bg-surface-muted" />
          </div>
          <div className="space-y-4 p-5">
            <div className="h-28 rounded-xl bg-brand" />
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-line-strong" />
              <div className="h-2.5 w-1/2 rounded-full bg-line" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="h-14 rounded-lg bg-surface-muted" />
              <div className="h-14 rounded-lg bg-surface-muted" />
              <div className="h-14 rounded-lg bg-surface-muted" />
            </div>
          </div>
        </div>

        {/* Teléfono */}
        <div className="absolute right-0 bottom-0 w-[38%] rounded-[1.75rem] border border-line bg-surface p-2 shadow-2xl shadow-violet-950/25 motion-safe:animate-float">
          <div className="space-y-2.5 rounded-[1.35rem] bg-surface-muted p-3">
            <div className="mx-auto h-1.5 w-10 rounded-full bg-line-strong" />
            <div className="h-16 rounded-xl bg-linear-to-br from-indigo-500 to-blue-500" />
            <div className="h-2 w-3/4 rounded-full bg-line-strong" />
            <div className="h-2 w-1/2 rounded-full bg-line" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="h-12 rounded-lg bg-surface" />
              <div className="h-12 rounded-lg bg-surface" />
            </div>
            <div className="h-8 rounded-full bg-brand" />
          </div>
        </div>
      </div>
    </div>
  )
}
