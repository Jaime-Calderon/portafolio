import { AccordionItem } from '../../components/ui/AccordionItem.tsx'
import type { FaqItem } from '../../content/index.ts'

/** Una pregunta que se abre para ver su respuesta. */
export function Question({ question, answer }: FaqItem) {
  return (
    <AccordionItem title={question}>
      <p className="leading-relaxed text-pretty text-muted">{answer}</p>
    </AccordionItem>
  )
}
