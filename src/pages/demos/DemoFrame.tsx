import type { ReactNode } from 'react'

/** Ventana de escritorio o celular. */
export type DemoFrameVariant = 'window' | 'phone'

interface DemoFrameProps {
  variant: DemoFrameVariant
  /** Título de la ventana (el celular no lo muestra: cada app pone su encabezado). */
  title: string
  children: ReactNode
}

/**
 * Marco decorativo donde vive cada demo.
 * Los dos marcos tienen la misma estructura (lo que no aplica queda vacío en su lugar), así la
 * demo de citas pasa del celular a la ventana sin desmontarse ni perder lo que hiciste.
 */
export function DemoFrame({ variant, title, children }: DemoFrameProps) {
  const isPhone = variant === 'phone'
  return (
    <div
      className={
        isPhone
          ? 'mx-auto w-full max-w-[22rem] rounded-[3rem] bg-slate-900 p-3 shadow-2xl shadow-indigo-950/30 ring-1 ring-white/10 dark:bg-black'
          : 'overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-indigo-950/5'
      }
    >
      {!isPhone && (
        <div className="flex items-center gap-3 border-b border-line bg-surface-muted px-4 py-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-3 rounded-full bg-rose-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-400" />
          </span>
          <span className="truncate text-xs font-semibold text-muted">{title}</span>
        </div>
      )}
      {/* @container: las demos acomodan sus columnas según el ancho de esta ventana, no el de la pantalla. */}
      <div
        className={
          isPhone ? 'relative h-[38rem] overflow-hidden rounded-[2.4rem] bg-canvas' : '@container min-h-[28rem] p-4 sm:p-6'
        }
      >
        {isPhone && (
          <div
            aria-hidden="true"
            className="absolute top-3 left-1/2 z-30 h-6 w-24 -translate-x-1/2 rounded-full bg-black"
          />
        )}
        {children}
      </div>
    </div>
  )
}
