import { Bell } from 'lucide-react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'

/** Paso 3 de recompensas: promociones del negocio y una notificación de prueba. */
export function RewardsPromos({ onNotify }: { onNotify: () => void }) {
  const t = useContent().demos.apps.rewards

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold text-ink">{t.promosTitle}</h3>
      <ul className="mt-4 space-y-3">
        {t.promos.map((promo, index) => (
          <li
            key={promo.title}
            className={cn('rounded-2xl p-4', index === 0 ? 'bg-brand text-white' : 'border border-line bg-surface')}
          >
            <p className={cn('font-semibold', index === 0 ? 'text-white' : 'text-ink')}>{promo.title}</p>
            <p className={cn('mt-0.5 text-sm', index === 0 ? 'text-white/85' : 'text-muted')}>{promo.detail}</p>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onNotify} className={cn(demoButton.secondary, 'mt-4 w-full rounded-2xl')}>
        <Bell aria-hidden="true" className="size-4" />
        {t.simulateNotification}
      </button>
    </div>
  )
}
