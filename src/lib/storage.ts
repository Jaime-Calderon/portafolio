/**
 * Claves de localStorage. El script inline de index.html usa las mismas:
 * si cambias una aquí, cámbiala también allá.
 */
export const STORAGE_KEYS = {
  language: 'jc-lang',
  theme: 'jc-theme',
} as const

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Almacenamiento no disponible (modo privado, bloqueado, etc.): se ignora.
  }
}
