'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setShowSuccess(false), 5000);
      } else {
        alert('Erro ao enviar mensagem. Tente novamente.');
      }
    } catch (error) {
      alert('Erro de conexão. Verifique sua internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container nav">
          <div className="logo">🌿 Foz do Iguaçu</div>
          <ul className="nav-links">
            <li><a href="#inicio">Início</a></li>
            <li><a href="#atracoes">Atrações</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="hero">
        <div className="container hero-content">
          <h1>Bem-vindo a Foz do Iguaçu</h1>
          <p>
            Descubra uma das cidades mais incríveis do Brasil, onde a natureza
            se encontra com a aventura. Das majestosas Cataratas do Iguaçu à
            imponente Usina de Itaipu, Foz oferece experiências inesquecíveis
            para todos os visitantes.
          </p>
          <a href="#atracoes" className="btn">Explorar Atrações</a>
        </div>
      </section>

      {/* Atrações */}
      <section id="atracoes" className="section">
        <div className="container">
          <h2 className="section-title">Principais Atrações</h2>
          <div className="attractions-grid">

            <div className="attraction-card">
              <div className="attraction-img">🌊</div>
              <div className="attraction-info">
                <h3>Cataratas do Iguaçu</h3>
                <p>
                  Uma das 7 Maravilhas da Natureza! Com 275 cachoeiras
                  distribuídas em 2,7 km de extensão, as Cataratas do Iguaçu
                  impressionam pela sua força e beleza. O Parque Nacional do
                  Iguaçu oferece trilhas, mirantes e passeios de barco
                  inesquecíveis.
                </p>
              </div>
            </div>

            <div className="attraction-card">
              <div className="attraction-img">🦜</div>
              <div className="attraction-info">
                <h3>Parque das Aves</h3>
                <p>
                  Um paraíso para os amantes da fauna! Com mais de 1.300 aves
                  de 150 espécies diferentes, o Parque das Aves é um dos
                  maiores santuários de aves da América Latina. Interação
                  única com tucanos, araras e muito mais.
                </p>
              </div>
            </div>

            <div className="attraction-card">
              <div className="attraction-img">⚡</div>
              <div className="attraction-info">
                <h3>Usina Hidrelétrica de Itaipu</h3>
                <p>
                  Maior usina hidrelétrica do mundo em geração de energia!
                  Visitas guiadas mostram a grandiosidade da engenharia
                  brasileira e paraguaia. Inclui mirantes, museu e espetáculo
                  de iluminação noturna.
                </p>
              </div>
            </div>

            <div className="attraction-card">
              <div className="attraction-img">🌍</div>
              <div className="attraction-info">
                <h3>Marco das Três Fronteiras</h3>
                <p>
                  Ponto onde Brasil, Paraguai e Argentina se encontram!
                  Marco histórico com mirante, shows de luz e som, e
                  restaurantes com vista privilegiada para os três países.
                </p>
              </div>
            </div>

            <div className="attraction-card">
              <div className="attraction-img">🛶</div>
              <div className="attraction-info">
                <h3>Passeios de Barco</h3>
                <p>
                  Aventura garantida nos rios Iguaçu e Paraná! Passeios de
                  barco que levam bem perto das quedas d'água, além de
                  passeios noturnos e pela divisa entre Brasil e Paraguai.
                </p>
              </div>
            </div>

            <div className="attraction-card">
              <div className="attraction-img">🛍️</div>
              <div className="attraction-info">
                <h3>Compras no Paraguai</h3>
                <p>
                  Ciudad del Este, no Paraguai, é um paraíso para compras!
                  Eletrônicos, perfumes, roupas e produtos importados com
                  preços imbatíveis. A apenas 10 minutos de Foz.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Entre em Contato</h2>
          <div className="contact-container">
            <div className="contact-info">
              <h3>Informações de Contato</h3>
              <p>
                <strong>📧 Email:</strong> contato@fozturismo.com.br<br />
                <strong>📞 Telefone:</strong> (45) 3521-5000<br />
                <strong>📍 Endereço:</strong> Rua São João, 123 - Centro,
                Foz do Iguaçu - PR<br />
                <strong>🕐 Horário:</strong> Seg-Sex: 8h-18h | Sáb: 9h-13h
              </p>
              <p>
                Tem dúvidas sobre passeios, hospedagem ou quer personalizar
                seu roteiro? Entre em contato conosco! Nossa equipe está
                pronta para ajudar você a planejar a melhor viagem da sua vida.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Assunto</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              {showSuccess && (
                <div className="success-message">
                  ✅ Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>
            © 2026 Foz do Iguaçu - Turismo. Todos os direitos reservados.<br />
            Feito com ❤️ para promover o turismo da região.
          </p>
        </div>
      </footer>
    </>
  );
}