import type { DemoAppContent } from './demos.ts'

/** Forma de los textos de la demo "App de recompensas". Cada bloque es una pantalla o una parte de ella. */

export interface RewardsDemoContent extends DemoAppContent {
  // ─── Celular, cuenta y puntos ───
  /** Pestañas de la barra inferior del celular (una por paso). */
  tabs: readonly string[]
  customer: string
  greeting: (name: string) => string
  level: string
  points: string
  initialPoints: number
  purchasePoints: number
  simulatePurchase: (points: number) => string
  pointsAdded: (points: number) => string
  toNextReward: (points: string, reward: string) => string
  rewardReady: string

  // ─── Premios y canje ───
  rewardsTitle: string
  rewardItems: readonly { name: string; cost: number }[]
  redeem: string
  missing: (points: string) => string
  codeTitle: string
  codeHint: string
  done: string
  redeemed: (reward: string) => string

  // ─── Promociones y notificaciones ───
  promosTitle: string
  promos: readonly { title: string; detail: string }[]
  simulateNotification: string
  notificationTitle: string
  notificationBody: string
  now: string
}
