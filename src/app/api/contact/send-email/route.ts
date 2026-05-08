import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import type { ContactFormData, ApiResponse } from '@/app/components/types'

// Configuração do transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // ou 'outlook', 'yahoo', etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export async function POST(request: Request): Promise<NextResponse<ApiResponse>> {
  try {
    const body: ContactFormData = await request.json()
    const { nome, email, mensagem } = body

    // Validação
    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      )
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'E-mail inválido' },
        { status: 400 }
      )
    }

    // Configuração do e-mail
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Contato do site de turismo - ${nome}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #1e5631; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #1e5631; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🌊 Nova mensagem do site de turismo</h2>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">👤 Nome:</div>
                <div>${nome}</div>
              </div>
              <div class="field">
                <div class="label">📧 E-mail:</div>
                <div>${email}</div>
              </div>
              <div class="field">
                <div class="label">💬 Mensagem:</div>
                <div style="background: white; padding: 15px; border-radius: 8px; margin-top: 5px;">
                  ${mensagem.replace(/\n/g, '<br>')}
                </div>
              </div>
            </div>
            <div class="footer">
              <p>Enviado através do site de turismo de Foz do Iguaçu</p>
            </div>
          </div>
        </body>
        </html>
      `
    }

    // Envia o e-mail
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: 'E-mail enviado com sucesso!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro detalhado ao enviar e-mail:', error)
    return NextResponse.json(
      { error: 'Erro interno ao enviar mensagem. Tente novamente mais tarde.' },
      { status: 500 }
    )
  }
}