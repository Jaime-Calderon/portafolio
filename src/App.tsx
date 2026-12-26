import { LanguageToggle } from './components/controls/LanguageToggle.tsx'
import { site } from './content/index.ts'
import { useContent } from './i18n/useLanguage.ts'

export function App() {
  const t = useContent()

  return (
    <main className="min-h-screen bg-canvas p-8">
      <LanguageToggle />
      <h1 className="mt-8 text-4xl font-extrabold text-brand">{site.name}</h1>
      <p className="mt-2 text-muted">{t.hero.tagline}</p>
    </main>
  )
}
