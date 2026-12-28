import type { ComponentType } from 'react'
import type { DemoId } from '../../content/index.ts'
import { BookingDemo } from './booking/BookingDemo.tsx'
import type { DemoFrameVariant } from './DemoFrame.tsx'
import type { DemoScreenProps } from './demo-shared.ts'
import { PosDemo } from './pos/PosDemo.tsx'
import { ProductionDemo } from './production/ProductionDemo.tsx'
import { RewardsDemo } from './rewards/RewardsDemo.tsx'

/** La app simulada de cada demo (la usan el recorrido y las miniaturas de características). */
export const demoScreens: Record<DemoId, ComponentType<DemoScreenProps>> = {
  pos: PosDemo,
  production: ProductionDemo,
  booking: BookingDemo,
  rewards: RewardsDemo,
}

/**
 * Marco de cada demo: ventana de escritorio o celular. La de citas cambia según el paso:
 * tu cliente reserva desde su celular y tú lo ves en la computadora.
 */
const demoFrames: Record<DemoId, DemoFrameVariant | readonly DemoFrameVariant[]> = {
  pos: 'window',
  production: 'window',
  booking: ['phone', 'phone', 'window', 'window', 'window'],
  rewards: 'phone',
}

export function frameFor(app: DemoId, step: number): DemoFrameVariant {
  const frame = demoFrames[app]
  return typeof frame === 'string' ? frame : (frame[step] ?? 'window')
}
