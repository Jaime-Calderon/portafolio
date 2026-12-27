import { Bell, Coffee, Gift, Sparkles, WalletCards } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { demoButton, useFormatters } from './demo-shared.ts'
import type { DemoScreenProps } from './demo-shared.ts'

const NAV_ICONS = [WalletCards, Gift, Bell]
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE_SIZE = 11

/** Código de canje de mentira, p. ej. "K7Q-2MX" (se genera al canjear, no al dibujar). */
function makeCode() {
  let code = ''
  for (let i = 0; i < 6; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  return `${code.slice(0, 3)}-${code.slice(3)}`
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

/** Demo de la app de recompensas: puntos, canje con código y promociones. */
export function RewardsDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.rewards
  const { number } = useFormatters()
  const [points, setPoints] = useState(t.initialPoints)
  const [bump, setBump] = useState(0)
  const [code, setCode] = useState<{ reward: string; value: string } | null>(null)
  // 0 = sin notificación; cada número nuevo muestra una y reinicia su temporizador.
  const [notification, setNotification] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (notification === 0) return
    const timer = window.setTimeout(() => setNotification(0), 5000)
    return () => window.clearTimeout(timer)
  }, [notification])

  const rewards = [...t.rewardItems].sort((a, b) => a.cost - b.cost)
  const next = rewards.find((reward) => reward.cost > points)
  const hasAvailable = rewards.some((reward) => reward.cost <= points)
  const progress = next ? Math.min(100, (points / next.cost) * 100) : 100

  const purchase = () => {
    setPoints((value) => value + t.purchasePoints)
    setBump((value) => value + 1)
    setMessage(t.pointsAdded(t.purchasePoints))
  }

  const redeem = (reward: { name: string; cost: number }) => {
    setPoints((value) => value - reward.cost)
    setCode({ reward: reward.name, value: makeCode() })
    setMessage(t.redeemed(reward.name))
  }

  return (
    <div className="flex h-full flex-col">
      {notification > 0 && (
        <div
          key={notification}
          className="absolute inset-x-3 top-11 z-20 rounded-2xl bg-surface/95 p-3 shadow-xl ring-1 ring-line backdrop-blur motion-safe:animate-fade-up"
        >
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="grid size-5 place-items-center rounded-md bg-brand text-white">
              <Coffee aria-hidden="true" className="size-3" />
            </span>
            <span className="font-semibold text-ink-soft">{t.windowTitle}</span>
            <span className="ml-auto">{t.now}</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-ink">{t.notificationTitle}</p>
          <p className="text-sm text-ink-soft">{t.notificationBody}</p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 font-bold text-ink">
            <Coffee aria-hidden="true" className="size-5 text-accent" />
            {t.windowTitle}
          </p>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent-soft-ink"
          >
            {t.customer.charAt(0)}
          </span>
        </div>

        {step === 0 && (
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
            <button type="button" onClick={purchase} className={cn(demoButton.primary, 'mt-4 w-full rounded-2xl py-3')}>
              <Sparkles aria-hidden="true" className="size-4" />
              {t.simulatePurchase(t.purchasePoints)}
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="mt-6">
            {code ? (
              <div className="text-center">
                <p className="text-sm font-semibold text-accent">{code.reward}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{t.codeTitle}</h3>
                <div className="mt-5">
                  <CodePattern code={code.value} />
                </div>
                <p className="mt-4 font-mono text-2xl font-bold tracking-[0.2em] text-ink">{code.value}</p>
                <p className="mt-1 text-xs text-muted">{t.codeHint}</p>
                <button
                  type="button"
                  onClick={() => setCode(null)}
                  className={cn(demoButton.secondary, 'mt-6 w-full rounded-2xl')}
                >
                  {t.done}
                </button>
              </div>
            ) : (
              <>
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
                      <li
                        key={reward.name}
                        className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
                      >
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
                            onClick={() => redeem(reward)}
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
              </>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="mt-6">
            <h3 className="text-lg font-bold text-ink">{t.promosTitle}</h3>
            <ul className="mt-4 space-y-3">
              {t.promos.map((promo, index) => (
                <li
                  key={promo.title}
                  className={cn('rounded-2xl p-4', index === 0 ? 'bg-brand text-white' : 'border border-line bg-surface')}
                >
                  <p className={cn('font-semibold', index === 0 ? 'text-white' : 'text-ink')}>{promo.title}</p>
                  <p className={cn('mt-0.5 text-sm', index === 0 ? 'text-white/85' : 'text-muted')}>
                    {promo.detail}
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setNotification((value) => value + 1)
                setMessage(`${t.notificationTitle} ${t.notificationBody}`)
              }}
              className={cn(demoButton.secondary, 'mt-4 w-full rounded-2xl')}
            >
              <Bell aria-hidden="true" className="size-4" />
              {t.simulateNotification}
            </button>
          </div>
        )}
      </div>

      <nav aria-label={t.windowTitle} className="grid grid-cols-3 border-t border-line bg-surface/90 px-2 pt-2 pb-4">
        {t.tabs.map((label, index) => {
          const Icon = NAV_ICONS[index] ?? Gift
          const active = index === step
          return (
            <button
              key={label}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => goTo(index)}
              className={cn(
                'flex flex-col items-center gap-1 rounded-xl py-1.5 text-[0.7rem] font-semibold transition',
                active ? 'text-accent' : 'text-muted hover:text-ink',
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
              {label}
            </button>
          )
        })}
      </nav>
      <output className="sr-only">{message}</output>
    </div>
  )
}
