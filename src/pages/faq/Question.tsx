import { useId, useState } from 'react'
import { Chevron } from '../../components/ui/Chevron.tsx'
import type { FaqItem } from '../../content/index.ts'
import { cn } from '../../lib/cn.ts'

/** Una pregunta que se abre y se cierra. Empieza cerrada y no cierra a las demás. */
export function Question({ question, answer }: FaqItem) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li
      className={cn(
        'rounded-2xl border bg-surface transition-colors duration-300',
        isOpen ? 'border-accent/50' : 'border-line hover:border-accent/40',
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left font-bold text-ink sm:px-6"
        >
          <span className="min-w-0 grow">{question}</span>
          <Chevron isOpen={isOpen} />
        </button>
      </h3>
      <p id={id} hidden={!isOpen} className="px-5 pb-5 leading-relaxed text-pretty text-muted sm:px-6">
        {answer}
      </p>
    </li>
  )
}
