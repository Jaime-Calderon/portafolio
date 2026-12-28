import { useId, type ReactNode } from 'react'
import { Chevron } from '../../../components/ui/Chevron.tsx'
import { cn } from '../../../lib/cn.ts'
import { keepInView } from '../../../lib/keep-in-view.ts'

/** Una de las tres columnas del proyecto. En pantallas angostas se abre y se cierra. */
export function ProjectColumn({
  number,
  title,
  hint,
  chosen,
  locked = false,
  collapsible,
  isOpen,
  onOpen,
  children,
}: {
  number: number
  title: string
  hint: string
  /** Lo que ya eligió, para leerlo con la columna cerrada. */
  chosen: string
  /** Qué falta elegir para activarla, o false si ya se puede usar. */
  locked?: string | false
  /** En pantallas angostas se abre y se cierra; en las anchas siempre está abierta. */
  collapsible: boolean
  isOpen: boolean
  onOpen: (isOpen: boolean) => void
  children: ReactNode
}) {
  const id = useId()
  const isLocked = locked !== false
  const isClosed = collapsible && (!isOpen || isLocked)

  const heading = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-300',
          isLocked ? 'bg-surface-muted text-muted' : 'bg-brand text-white',
        )}
      >
        {number}
      </span>
      <span id={`${id}-title`} className="grow">
        {title}
      </span>
    </>
  )

  return (
    <fieldset
      disabled={isLocked}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-hint`}
      className={cn(
        'relative min-w-0 rounded-3xl border p-5 transition-colors duration-300',
        isLocked ? 'border-dashed border-line-strong' : 'border-line bg-surface',
      )}
    >
      <h4 className="text-lg font-bold text-ink">
        {collapsible ? (
          <button
            type="button"
            aria-expanded={!isClosed}
            aria-controls={`${id}-panel`}
            onClick={(event) => {
              onOpen(!isOpen)
              keepInView(event.currentTarget)
            }}
            // Cerrada, se puede tocar toda la tarjeta y no solo el título.
            className={cn(
              'flex w-full items-center gap-3 rounded-xl text-left',
              isClosed && 'after:absolute after:inset-0 after:rounded-3xl',
            )}
          >
            {heading}
            {!isLocked && <Chevron isOpen={isOpen} />}
          </button>
        ) : (
          <span className="flex items-center gap-3">{heading}</span>
        )}
      </h4>
      <p
        id={`${id}-hint`}
        className={cn('mt-2 text-sm', isLocked || (isClosed && chosen) ? 'font-semibold text-accent' : 'text-muted')}
      >
        {locked || (isClosed && chosen) || hint}
      </p>
      <div
        id={`${id}-panel`}
        hidden={isClosed}
        className={cn('mt-4 grid gap-2.5 transition-opacity duration-300', isLocked && 'opacity-45')}
      >
        {children}
      </div>
    </fieldset>
  )
}
