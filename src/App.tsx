import { Header } from './components/layout/Header.tsx'
import { DemosPage } from './pages/demos/DemosPage.tsx'
import { FaqPage } from './pages/faq/FaqPage.tsx'
import { HomePage } from './pages/home/HomePage.tsx'
import { IncludedPage } from './pages/included/IncludedPage.tsx'
import { PrivacyPage } from './pages/privacy/PrivacyPage.tsx'
import { ProfilePage } from './pages/profile/ProfilePage.tsx'
import { QuotePage } from './pages/quote/QuotePage.tsx'

/**
 * El sitio completo: el menú, que nunca cambia, y siete páginas. La principal siempre está; las otras
 * van encima y solo se ven con su dirección (ver lib/page-route.ts).
 */
export function App() {
  return (
    <>
      <Header />
      <HomePage />
      <IncludedPage />
      <ProfilePage />
      <DemosPage />
      <FaqPage />
      <QuotePage />
      <PrivacyPage />
    </>
  )
}
