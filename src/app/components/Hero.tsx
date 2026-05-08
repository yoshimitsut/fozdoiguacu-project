'use client'

import Link from 'next/link'

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault()
    const contactSection = document.getElementById('contato')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      className="hero" 
      style={{ backgroundImage: 'linear-gradient(rgba(0, 40, 20, 0.6), rgba(0, 20, 10, 0.7)), url(/images/hero.png)' }}
    >
      <h1 className="hero-title">🌊 Foz do Iguaçu</h1>
      <p className="hero-subtitle">
        Maravilhas naturais, cultura vibrante e experiências inesquecíveis no coração da América do Sul.
      </p>
      <Link 
        href="#contato" 
        onClick={scrollToContact}
        className="hero-button"
      >
        📩 Planeje sua viagem
      </Link>
    </section>
  )
}