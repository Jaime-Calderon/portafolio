import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

/** Campos de la página "Cotizar": texto, opciones como tarjetas y mensajes de error. */

export const inputClasses =
  'mt-2 block w-full min-w-0 rounded-xl border border-line-strong bg-surface-muted/40 px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent aria-invalid:border-chart-down'

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-chart-down">
      {message}
    </p>
  )
}

interface FieldProps {
  id: string
  label: string
  /** Aclaración junto al nombre, p. ej. "Opcional". */
  optional?: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  maxLength: number
}

function FieldLabel({ id, label, optional }: Pick<FieldProps, 'id' | 'label' | 'optional'>) {
  return (
    <label htmlFor={id} className="text-sm font-semibold text-ink-soft">
      {label}
      {optional && <span className="font-normal text-muted"> ({optional.toLowerCase()})</span>}
    </label>
  )
}

export function TextField({
  id,
  label,
  optional,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  maxLength,
  autoComplete,
}: FieldProps & { type?: 'text' | 'email' | 'tel'; autoComplete?: string }) {
  const errorId = `${id}-error`
  return (
    <div>
      <FieldLabel id={id} label={label} optional={optional} />
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={inputClasses}
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function TextArea({ id, label, optional, value, onChange, error, placeholder, maxLength }: FieldProps) {
  const errorId = `${id}-error`
  return (
    <div>
      <FieldLabel id={id} label={label} optional={optional} />
      <textarea
        id={id}
        rows={4}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(inputClasses, 'resize-y')}
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}

/** Cuadrito o círculo con su palomita; solo decora, el control real va oculto en la tarjeta. */
export function CheckMark({ checked, round = false }: { checked: boolean; round?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-5 shrink-0 items-center justify-center border transition-colors',
        round ? 'rounded-full' : 'rounded-md',
        checked ? 'border-transparent bg-brand text-white' : 'border-line-strong',
      )}
    >
      {checked && <Check className="size-3.5 motion-safe:animate-pop" strokeWidth={3} />}
    </span>
  )
}

/** Una opción como tarjeta: casilla (varias) o botón de radio (una). */
export function OptionCard({
  type,
  id,
  name,
  label,
  hint,
  checked,
  locked = false,
  onToggle,
  describedBy,
}: {
  type: 'checkbox' | 'radio'
  id?: string
  name: string
  label: string
  hint?: ReactNode
  checked: boolean
  /** No se puede cambiar, pero sí recibe el foco para que se escuche por qué. */
  locked?: boolean
  onToggle: () => void
  describedBy?: string
}) {
  return (
    <label
      className={cn(
        'flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-colors',
        'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
        locked ? 'cursor-default' : 'cursor-pointer has-disabled:cursor-not-allowed',
        checked
          ? 'border-accent bg-accent-soft text-accent-soft-ink'
          : locked
            ? 'border-dashed border-line-strong text-muted'
            : 'border-line bg-surface-muted/40 text-ink not-has-disabled:hover:border-accent',
      )}
    >
      <input
        id={id}
        type={type}
        name={name}
        checked={checked}
        aria-disabled={locked || undefined}
        onChange={() => {
          if (!locked) onToggle()
        }}
        aria-describedby={describedBy}
        className="sr-only"
      />
      <CheckMark checked={checked} round={type === 'radio'} />
      <span className="min-w-0">
        <span className="block">{label}</span>
        {hint && <span className="mt-0.5 block text-xs font-normal text-muted">{hint}</span>}
      </span>
    </label>
  )
}

/** Opciones en cuadrícula. La primera lleva el `id`, para poder mandarle el foco si falta elegir. */
export function OptionGrid<T extends string>({
  type,
  id,
  order,
  textOf,
  isChecked,
  onToggle,
  error,
  className = 'sm:grid-cols-2',
}: {
  type: 'checkbox' | 'radio'
  id: string
  order: readonly T[]
  textOf: (value: T) => { label: string; hint?: string }
  isChecked: (value: T) => boolean
  onToggle: (value: T) => void
  error?: string
  className?: string
}) {
  const errorId = `${id}-error`
  return (
    <>
      <div className={cn('grid gap-3', className)}>
        {order.map((value, index) => (
          <OptionCard
            key={value}
            type={type}
            id={index === 0 ? id : undefined}
            name={id}
            {...textOf(value)}
            checked={isChecked(value)}
            onToggle={() => onToggle(value)}
            describedBy={error ? errorId : undefined}
          />
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </>
  )
}
