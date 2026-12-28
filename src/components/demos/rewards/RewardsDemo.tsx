import { Bell, Coffee, Gift, WalletCards } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import type { DemoScreenProps } from '../demo-shared.ts'
import { RewardsCard } from './RewardsCard.tsx'
import { RewardsPromos } from './RewardsPromos.tsx'
import { RewardsRedeem } from './RewardsRedeem.tsx'
import { makeCode } from './rewards-model.ts'
import type { Reward } from './rewards-model.ts'

const NAV_ICONS = [WalletCards, Gift, Bell]

/**
 * Demo de la app de recompensas (un café ficticio): puntos, canje con código y promociones.
 * Aquí vive el estado y el marco del celular (encabezado, notificación y barra de abajo);
 * cada pestaña es un archivo aparte.
 */
export function RewardsDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.rewards

  // ─── Estado ───
  const [points, setPoints] = useState(t.initialPoints)
  const [bump, setBump] = useState(0)
  const [code, setCode] = useState<{ reward: string; value: string } | null>(null)
  /** 0 = sin notificación; cada número nuevo muestra una y reinicia su temporizador. */
  const [notification, setNotification] = useState(0)
  /** Aviso para lectores de pantalla de lo último que pasó. */
  const [message, setMessage] = useState('')

  // La notificación se esconde sola a los 5 segundos.
  useEffect(() => {
    if (notification === 0) return
    const timer = window.setTimeout(() => setNotification(0), 5000)
    return () => window.clearTimeout(timer)
  }, [notification])

  // ─── Premios: el siguiente por alcanzar y si ya hay alguno disponible ───
  const rewards = [...t.rewardItems].sort((a, b) => a.cost - b.cost)
  const next = rewards.find((reward) => reward.cost > points)
  const hasAvailable = rewards.some((reward) => reward.cost <= points)

  // ─── Acciones ───
  const purchase = () => {
    setPoints((value) => value + t.purchasePoints)
    setBump((value) => value + 1)
    setMessage(t.pointsAdded(t.purchasePoints))
  }

  const redeem = (reward: Reward) => {
    setPoints((value) => value - reward.cost)
    setCode({ reward: reward.name, value: makeCode() })
    setMessage(t.redeemed(reward.name))
  }

  const notify = () => {
    setNotification((value) => value + 1)
    setMessage(`${t.notificationTitle} ${t.notificationBody}`)
  }

  // ─── Celular: notificación, encabezado, pestaña activa y barra de abajo ───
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
          <RewardsCard
            points={points}
            bump={bump}
            next={next}
            hasAvailable={hasAvailable}
            onPurchase={purchase}
            goTo={goTo}
          />
        )}
        {step === 1 && (
          <RewardsRedeem
            points={points}
            rewards={rewards}
            code={code}
            onRedeem={redeem}
            onDone={() => setCode(null)}
          />
        )}
        {step === 2 && <RewardsPromos onNotify={notify} />}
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
