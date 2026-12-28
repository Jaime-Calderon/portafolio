import { cn } from '../../lib/cn.ts'

/**
 * Estilos de los botones del sitio, separados del componente para usarlos también en enlaces.
 * primary = relleno morado, secondary = con borde, ghost = solo texto, light = blanco, para fondos morados.
 */

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'
export type ButtonSize = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-200'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-lg shadow-violet-600/25 hover:shadow-xl hover:shadow-violet-600/40 motion-safe:hover:-translate-y-0.5',
  secondary:
    'border border-line-strong bg-surface/70 text-ink backdrop-blur hover:border-accent hover:text-accent motion-safe:hover:-translate-y-0.5',
  ghost: 'text-ink-soft hover:bg-accent-soft hover:text-accent-soft-ink',
  light: 'bg-white text-violet-800 shadow-lg shadow-indigo-950/20 hover:bg-violet-50 focus-visible:outline-white',
}

const sizes: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className)
}

/** Enlace de texto, casi siempre con una flecha al final. */
export const textLink =
  'inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline'
