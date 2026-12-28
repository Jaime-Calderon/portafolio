import { Footer } from '../../components/layout/Footer.tsx'
import { mainContentId } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { usePage } from '../../lib/page-route.ts'
import { About } from './About.tsx'
import { Contact } from './Contact.tsx'
import { Hero } from './Hero.tsx'
import { PageTeaser } from './PageTeaser.tsx'
import { Profile } from './Profile.tsx'
import { Projects } from './Projects.tsx'
import { Services } from './Services.tsx'

/**
 * Página principal: lo primordial. "Qué incluye" y las preguntas frecuentes solo se resumen aquí.
 * Mientras se ve otra página queda atrás, en el mismo lugar, sin recibir foco ni clics.
 */
export function HomePage() {
  const { included, faq } = useContent()
  return (
    <div inert={usePage() !== 'home'}>
      <main id={mainContentId} tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <Projects />
        <PageTeaser page="included" text={included.teaser} />
        <Profile />
        <PageTeaser page="faq" text={faq.teaser} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
