import { ShieldCheck } from 'lucide-react'
import { pricing } from '../../content/index.ts'
import { useFormatters } from '../../hooks/useFormatters.ts'
import { useContent } from '../../i18n/useLanguage.ts'

/** Aviso de la mensualidad recomendada. Va aparte del rango y nunca se suma. */
export function MonthlyNotice() {
  const t = useContent().quote.monthly
  const { money } = useFormatters()
  return (
    <div className="flex gap-4 rounded-2xl border border-accent/40 bg-accent-soft p-5 motion-safe:animate-fade-up">
      <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
      <div>
        <p className="font-bold text-ink">{t.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-soft">{t.text}</p>
        <p className="mt-2 text-sm font-semibold text-accent-soft-ink">{t.price(money(pricing.monthly))}</p>
      </div>
    </div>
  )
}
