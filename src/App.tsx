import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { mainContentId } from './content/index.ts'

export function App() {
  return (
    <>
      <Header />
      <main id={mainContentId} tabIndex={-1} className="outline-none" />
      <Footer />
    </>
  )
}
