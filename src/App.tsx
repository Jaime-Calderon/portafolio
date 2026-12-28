import { DemoScreen } from './components/demos/DemoScreen.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { About } from './components/sections/About.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Process } from './components/sections/Process.tsx'
import { Profile } from './components/sections/Profile.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { Services } from './components/sections/Services.tsx'
import { mainContentId } from './content/index.ts'

/**
 * La página completa: menú, las siete secciones en orden y pie de página.
 * La pantalla de demos va encima de todo y solo se ve cuando la dirección es #demo-….
 */
export function App() {
  return (
    <>
      <Header />
      <main id={mainContentId} tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Profile />
        <Contact />
      </main>
      <Footer />
      <DemoScreen />
    </>
  )
}
