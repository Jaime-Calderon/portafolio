/** Reglas de la app de recompensas, sin nada de pantalla. */

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** Un premio y cuántos puntos cuesta. */
export interface Reward {
  name: string
  cost: number
}

/** Código de canje de mentira, p. ej. "K7Q-2MX" (se genera al canjear, no al dibujar). */
export function makeCode() {
  let code = ''
  for (let i = 0; i < 6; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  return `${code.slice(0, 3)}-${code.slice(3)}`
}
