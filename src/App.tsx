import { EstimateForm } from './components/EstimateForm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LocalTrust } from './components/LocalTrust'
import { MobileCallBar } from './components/MobileCallBar'
import { Services } from './components/Services'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <LocalTrust />
        <EstimateForm />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  )
}

export default App
