import { Header } from './components/layout/Header.tsx'
import { DemosPage } from './pages/demos/DemosPage.tsx'
import { FaqPage } from './pages/faq/FaqPage.tsx'
import { HomePage } from './pages/home/HomePage.tsx'
import { IncludedPage } from './pages/included/IncludedPage.tsx'
import { QuotePage } from './pages/quote/QuotePage.tsx'

/**
 * El sitio completo: el menú, que nunca cambia, y cinco páginas. La principal siempre está; las otras
 * van encima y solo se ven con su dirección (ver lib/page-route.ts).
 */
export function App() {
  return (
    <>
      <Header />
      <HomePage />
      <IncludedPage />
      <DemosPage />
      <FaqPage />
      <QuotePage />
    </>
  )
}
