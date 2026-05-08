import Hero from './components/Hero'
import Attractions from './components/Attractions'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="about-section">
        <h2 className="section-title">✨ Sobre Foz do Iguaçu</h2>
        <p className="about-text">
          Foz do Iguaçu, no Paraná, é o lar das impressionantes <strong>Cataratas do Iguaçu</strong>, uma das 7 Maravilhas da Natureza.
          A cidade respira diversidade cultural, com fronteiras para Argentina e Paraguai, oferecendo ecoturismo, compras e uma culinária única.
          Venha se encantar com a força da natureza e a hospitalidade brasileira!
        </p>
      </section>

      <Attractions />
      <ContactForm />
      <Footer />
    </main>
  )
}