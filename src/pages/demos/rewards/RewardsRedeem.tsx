import { Gift } from 'lucide-react'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { demoButton } from '../demo-shared.ts'
import type { Reward } from './rewards-model.ts'

const CODE_SIZE = 11

interface RewardsRedeemProps {
  points: number
  /** Premios del más barato al más caro. */
  rewards: readonly Reward[]
  /** Código del último canje; mientras exista, se muestra en lugar de la lista. */
  code: { reward: string; value: string } | null
  onRedeem: (reward: Reward) => void
  onDone: () => void
}

/** Paso 2 de recompensas: la lista de premios y, al canjear, el código para mostrar en caja. */
export function RewardsRedeem({ points, rewards, code, onRedeem, onDone }: RewardsRedeemProps) {
  const t = useContent().demos.apps.rewards
  const { number } = useFormatters()

  // ─── Código de canje ───
  if (code) {
    return (
      <div className="mt-6 text-center">
        <p className="text-sm font-semibold text-accent">{code.reward}</p>
        <h3 className="mt-1 text-lg font-bold text-ink">{t.codeTitle}</h3>
        <div className="mt-5">
          <CodePattern code={code.value} />
        </div>
        <p className="mt-4 font-mono text-2xl font-bold tracking-[0.2em] text-ink">{code.value}</p>
        <p className="mt-1 text-xs text-muted">{t.codeHint}</p>
        <button type="button" onClick={onDone} className={cn(demoButton.secondary, 'mt-6 w-full rounded-2xl')}>
          {t.done}
        </button>
      </div>
    )
  }

  // ─── Lista de premios: los que ya alcanza traen botón de canjear ───
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-ink">{t.rewardsTitle}</h3>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-ink">
          {number(points)} {t.points}
        </span>
      </div>
      <ul className="mt-4 space-y-3">
        {rewards.map((reward) => {
          const missing = reward.cost - points
          return (
            <li key={reward.name} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"
              >
                <Gift className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">{reward.name}</span>
                <span className="block text-xs text-muted">
                  {number(reward.cost)} {t.points}
                </span>
              </span>
              {missing <= 0 ? (
                <button
                  type="button"
                  onClick={() => onRedeem(reward)}
                  className="rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
                >
                  {t.redeem}
                  <span className="sr-only"> {reward.name}</span>
                </button>
              ) : (
                <span className="text-right text-xs text-muted">{t.missing(number(missing))}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Dibujo decorativo tipo QR: siempre el mismo para el mismo código. */
function CodePattern({ code }: { code: string }) {
  let seed = 0
  for (const char of code) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) >>> 0
  const isFinder = (x: number, y: number) =>
    [
      [0, 0],
      [CODE_SIZE - 3, 0],
      [0, CODE_SIZE - 3],
    ].some(([cx = 0, cy = 0]) => x >= cx && x < cx + 3 && y >= cy && y < cy + 3)
  const cells: boolean[] = []
  for (let i = 0; i < CODE_SIZE * CODE_SIZE; i++) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0
    cells.push(isFinder(i % CODE_SIZE, Math.floor(i / CODE_SIZE)) || (seed >>> 16) % 2 === 0)
  }

  return (
    <div
      aria-hidden="true"
      className="mx-auto grid w-40 grid-cols-11 gap-0.5 rounded-2xl bg-white p-3 shadow-inner ring-1 ring-black/5"
    >
      {cells.map((filled, index) => (
        <span
          key={index}
          className={cn('aspect-square rounded-[2px]', filled ? 'bg-slate-900' : 'bg-transparent')}
        />
      ))}
    </div>
  )
}
