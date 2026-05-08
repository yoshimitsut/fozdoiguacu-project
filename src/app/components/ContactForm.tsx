'use client'

import { useState, ChangeEvent, FormEvent } from 'react'
import { ContactFormData, StatusMessage } from './types'

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    nome: '',
    email: '',
    mensagem: ''
  })

  const [status, setStatus] = useState<StatusMessage>({ type: '', message: '' })
  const [loading, setLoading] = useState<boolean>(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({
          type: 'success',
          message: '✅ Mensagem enviada com sucesso! Responderemos em breve.'
        })
        setFormData({ nome: '', email: '', mensagem: '' })
      } else {
        setStatus({
          type: 'error',
          message: data.error || '❌ Erro ao enviar mensagem. Tente novamente.'
        })
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: '❌ Erro de conexão. Tente novamente mais tarde.'
      })
    } finally {
      setLoading(false)
      setTimeout(() => {
        setStatus({ type: '', message: '' })
      }, 5000)
    }
  }

  return (
    <div className="container" id="contato">
      <h2 className="section-title">📧 Fale Conosco</h2>
      <div className="contact-form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nome completo</label>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Seu e-mail</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Mensagem</label>
            <textarea
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              rows={5}
              placeholder="Gostaria de mais informações sobre pacotes, dúvidas ou sugestões..."
              required
              className="form-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="form-button"
          >
            {loading ? 'Enviando...' : '✉️ Enviar mensagem'}
          </button>

          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}