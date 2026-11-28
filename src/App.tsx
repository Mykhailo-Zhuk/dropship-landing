import { LanguageProvider } from './i18n'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { DetailsSection } from './components/DetailsSection'
import { CraftStatement } from './components/CraftStatement'
import { FitSection } from './components/FitSection'
import { SpecsSection } from './components/SpecsSection'
import { Faq } from './components/Faq'
import { OrderForm } from './components/OrderForm'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main id="top">
        <Hero />
        <DetailsSection />
        <CraftStatement />
        <FitSection />
        <SpecsSection />
        <Faq />
        <OrderForm />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
