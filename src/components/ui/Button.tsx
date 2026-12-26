import type { ComponentPropsWithoutRef } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './button-styles.ts'

interface StyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

/** Enlace con apariencia de botón. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'a'> & StyleProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  )
}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: Omit<ComponentPropsWithoutRef<'button'>, 'type'> & StyleProps) {
  return (
    <button type="button" className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </button>
  )
}
