import type { ComponentType } from 'react'
import type { DemoId } from '../../content/index.ts'
import type { DemoScreenProps } from './demo-shared.ts'
import { PosDemo } from './PosDemo.tsx'
import { ProductionDemo } from './ProductionDemo.tsx'
import { RewardsDemo } from './RewardsDemo.tsx'

/** La app simulada de cada demo (la usan el recorrido y las miniaturas de características). */
export const demoScreens: Record<DemoId, ComponentType<DemoScreenProps>> = {
  pos: PosDemo,
  production: ProductionDemo,
  rewards: RewardsDemo,
}

/** Marco de cada demo: ventana de escritorio o celular. */
export const demoFrames: Record<DemoId, 'window' | 'phone'> = {
  pos: 'window',
  production: 'window',
  rewards: 'phone',
}
