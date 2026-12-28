import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { mainContentId } from './content/index.ts'
import { usePage } from './hooks/usePage.ts'
import { DemosPage } from './pages/demos/DemosPage.tsx'
import { Faq } from './pages/faq/FaqPage.tsx'
import { About } from './pages/home/About.tsx'
import { Contact } from './pages/home/Contact.tsx'
import { Hero } from './pages/home/Hero.tsx'
import { Profile } from './pages/home/Profile.tsx'
import { Projects } from './pages/home/Projects.tsx'
import { Services } from './pages/home/Services.tsx'
import { Included } from './pages/included/IncludedPage.tsx'
import { QuotePage } from './pages/quote/QuotePage.tsx'

/**
 * El sitio completo: el menú, que nunca cambia, y tres páginas: la principal con sus ocho secciones,
 * las demos (#demo-…) y "Cotizar" (#cotizar). Las dos últimas van encima y solo se ven con su dirección.
 */
export function App() {
  const page = usePage()
  return (
    <>
      <Header />
      {/* Mientras se ve otra página, esta queda atrás sin recibir foco ni clics. */}
      <div inert={page !== 'home'}>
        <main id={mainContentId} tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Included />
          <Profile />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
      <DemosPage />
      <QuotePage />
    </>
  )
}
