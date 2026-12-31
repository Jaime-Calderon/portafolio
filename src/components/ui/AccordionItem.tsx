import { useId, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import { Chevron } from './Chevron.tsx'

/** Renglón de una lista que se abre y se cierra. Empieza cerrado y no cierra a los demás. */
export function AccordionItem({
  title,
  heading: Heading = 'h3',
  children,
}: {
  title: ReactNode
  /** Nivel del título, según lo que tenga arriba. */
  heading?: 'h3' | 'h4'
  children: ReactNode
}) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li
      className={cn(
        'rounded-2xl border bg-surface transition-colors duration-300',
        isOpen ? 'border-accent/50' : 'border-line hover:border-accent/40',
      )}
    >
      <Heading>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left font-bold text-ink sm:px-6"
        >
          <span className="min-w-0 grow">{title}</span>
          <Chevron isOpen={isOpen} />
        </button>
      </Heading>
      <div id={id} hidden={!isOpen} className="px-5 pb-5 sm:px-6">
        {children}
      </div>
    </li>
  )
}
