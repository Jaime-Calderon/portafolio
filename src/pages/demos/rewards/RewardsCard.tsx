import { Gift, Sparkles } from 'lucide-react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import type { Reward } from './rewards-model.ts'

interface RewardsCardProps {
  points: number
  /** Cambia con cada compra para repetir la animación de "+puntos". */
  bump: number
  /** El siguiente premio que todavía no alcanza (undefined = ya alcanza todos). */
  next: Reward | undefined
  hasAvailable: boolean
  onPurchase: () => void
  goTo: (step: number) => void
}

/** Paso 1 de recompensas: la tarjeta de puntos con la barra hacia el siguiente premio. */
export function RewardsCard({ points, bump, next, hasAvailable, onPurchase, goTo }: RewardsCardProps) {
  const t = useContent().demos.apps.rewards
  const { number } = useFormatters()
  const progress = next ? Math.min(100, (points / next.cost) * 100) : 100

  return (
    <div className="mt-6">
      <p className="text-sm text-muted">{t.greeting(t.customer)}</p>
      <div className="relative mt-3 overflow-hidden rounded-3xl bg-brand p-5 text-white shadow-lg shadow-violet-600/30">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <div aria-hidden="true" className="absolute -top-10 -right-10 size-32 rounded-full bg-white/15 blur-2xl" />
        <div className="relative">
          <p className="text-xs font-semibold tracking-wide text-white/85 uppercase">{t.level}</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tabular-nums">{number(points)}</span>
            <span className="text-sm text-white/85">{t.points}</span>
            {bump > 0 && (
              <span
                key={bump}
                className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold motion-safe:animate-fade-up"
              >
                +{t.purchasePoints}
              </span>
            )}
          </p>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/90">
            {next ? t.toNextReward(number(next.cost - points), next.name) : t.rewardReady}
          </p>
        </div>
      </div>
      {hasAvailable && (
        <button
          type="button"
          onClick={() => goTo(1)}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-left text-sm font-semibold text-emerald-800 transition hover:bg-emerald-500/15 dark:text-emerald-200"
        >
          <Gift aria-hidden="true" className="size-5 shrink-0" />
          {t.rewardReady}
        </button>
      )}
      <button type="button" onClick={onPurchase} className={cn(demoButton.primary, 'mt-4 w-full rounded-2xl py-3')}>
        <Sparkles aria-hidden="true" className="size-4" />
        {t.simulatePurchase(t.purchasePoints)}
      </button>
    </div>
  )
}
