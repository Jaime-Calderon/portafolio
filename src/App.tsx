import { DemoScreen } from './components/demos/DemoScreen.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { About } from './components/sections/About.tsx'
import { QuoteScreen } from './components/quote/QuoteScreen.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Faq } from './components/sections/Faq.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Included } from './components/sections/Included.tsx'
import { Profile } from './components/sections/Profile.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { Services } from './components/sections/Services.tsx'
import { mainContentId } from './content/index.ts'
import { usePage } from './hooks/usePage.ts'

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
      <DemoScreen />
      <QuoteScreen />
    </>
  )
}
