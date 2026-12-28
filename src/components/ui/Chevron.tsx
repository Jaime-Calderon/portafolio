import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/cn.ts'

/** Flecha de lo que se despliega: gira al abrirse. */
export function Chevron({ isOpen }: { isOpen: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')}
    />
  )
}
