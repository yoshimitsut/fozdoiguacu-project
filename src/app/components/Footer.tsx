export default function Footer() {
  const footerStyle = {
    background: '#1a3b2f',
    color: 'white',
    textAlign: 'center' as const,
    padding: '2rem',
    marginTop: '2rem'
  }

  return (
    <footer style={footerStyle}>
      <p>🌴 Foz do Iguaçu - Destino que conecta natureza, aventura e culturas 🌴</p>
      <p style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
        © 2026 Turismo Foz - Todos os direitos reservados
      </p>
    </footer>
  )
}