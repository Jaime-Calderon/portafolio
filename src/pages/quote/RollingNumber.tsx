import { useEffect, useRef, useState } from 'react'
import { pricing } from '../../content/index.ts'
import { useMediaQuery } from '../../hooks/useMediaQuery.ts'
import { cn } from '../../lib/cn.ts'

/**
 * El rango con números de contador, como la caja del súper. Las dos puntas avanzan juntas en
 * saltos de $500. Es solo visual: quien lo usa pone aparte el texto para lectores de pantalla.
 */

type Pair = readonly [number, number]

/** Lleva los dos valores al nuevo destino en menos de un segundo, desde donde vayan. */
function useRollingPair(min: number, max: number): Pair {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [values, setValues] = useState<Pair>([0, 0])
  const current = useRef<Pair>(values)

  useEffect(() => {
    if (reducedMotion) {
      current.current = [min, max]
      return
    }
    const [fromMin, fromMax] = current.current
    const steps = Math.max(Math.abs(min - fromMin), Math.abs(max - fromMax)) / pricing.step
    const duration = Math.min(900, 240 + steps * 70)
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration))
      const eased = 1 - (1 - progress) ** 3
      current.current =
        progress === 1 ? [min, max] : [fromMin + (min - fromMin) * eased, fromMax + (max - fromMax) * eased]
      setValues(current.current)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [min, max, reducedMotion])

  return reducedMotion ? [min, max] : values
}

// ─── Dígitos ───

/** Una casilla del contador: la cifra actual sube y deja entrar a la siguiente. */
function Cell({ current, next, turn }: { current: string; next: string; turn: number }) {
  return (
    <span className="inline-block h-[1.2em] overflow-hidden">
      <span className="block" style={{ transform: `translateY(${-turn * 50}%)` }}>
        <span className="block">{current}</span>
        <span className="block">{next}</span>
      </span>
    </span>
  )
}

function RollingMoney({ value }: { value: number }) {
  const { step } = pricing
  // Entre un salto y otro el giro acelera y frena, para que se sienta cada tope de $500.
  const whole = Math.floor(value / step)
  const part = value / step - whole
  const turn = part * part * (3 - 2 * part)
  const shown = (whole + turn) * step
  const hundreds = (steps: number) => String((steps * step) % 1000).padStart(3, '0')

  // De miles hacia arriba, cada cifra gira solo cuando las de abajo completan la vuelta.
  const thousands = []
  for (let unit = 1000; unit === 1000 || shown > unit - step; unit *= 10) {
    const count = Math.floor(shown / unit)
    const unitTurn = Math.max(0, (shown - count * unit - (unit - step)) / step)
    thousands.unshift(
      <Cell
        key={unit}
        current={count === 0 && unit > 1000 ? '' : String(count % 10)}
        next={String((count + 1) % 10)}
        turn={unitTurn}
      />,
    )
  }

  return (
    <span className="inline-flex leading-[1.2] tabular-nums">
      $
      {thousands}
      ,
      <Cell current={hundreds(whole)} next={hundreds(whole + 1)} turn={turn} />
    </span>
  )
}

export function RollingRange({
  min,
  max,
  to,
  from,
  className,
}: {
  min: number
  max: number
  /** Palabra entre los dos números. */
  to: string
  /** Si viene, se ve "Desde" y solo el primer número. */
  from?: string
  className?: string
}) {
  const [shownMin, shownMax] = useRollingPair(min, max)
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex flex-wrap items-center gap-x-2 font-extrabold whitespace-nowrap', className)}
    >
      {from && <span className="text-[0.6em] font-semibold opacity-85">{from}</span>}
      <RollingMoney value={shownMin} />
      {!from && (
        <>
          <span className="text-[0.6em] font-semibold opacity-85">{to}</span>
          <RollingMoney value={shownMax} />
        </>
      )}
    </span>
  )
}
