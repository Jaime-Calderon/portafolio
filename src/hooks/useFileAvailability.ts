import { useEffect, useState } from 'react'

export type FileAvailability = 'checking' | 'available' | 'missing'

/**
 * Comprueba si un archivo estático existe de verdad.
 * Cuando falta, el servidor (y luego el hosting) responde con index.html,
 * así que además del código 200 se revisa el tipo de contenido.
 */
export function useFileAvailability(url: string, expectedType: string): FileAvailability {
  const [state, setState] = useState<FileAvailability>('checking')

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { method: 'HEAD', cache: 'no-store', signal: controller.signal })
      .then((response) => {
        const type = response.headers.get('content-type') ?? ''
        setState(response.ok && type.includes(expectedType) ? 'available' : 'missing')
      })
      .catch(() => {
        if (!controller.signal.aborted) setState('missing')
      })
    return () => controller.abort()
  }, [url, expectedType])

  return state
}
