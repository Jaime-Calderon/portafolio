import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección que cruza una franja horizontal cerca del centro
 * de la pantalla. Sirve para resaltar el enlace activo del menú.
 * `ids` debe ser una referencia estable (una constante fuera del componente).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setActiveId(ids.find((id) => visible.has(id)) ?? null)
      },
      // Franja entre el 40 % y el 45 % de la altura de la ventana.
      { rootMargin: '-40% 0px -55% 0px' },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
