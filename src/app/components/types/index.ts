export interface Attraction {
  id: number
  name: string
  description: string
  image: string
}

export interface ContactFormData {
  nome: string
  email: string
  mensagem: string
}

export interface ApiResponse {
  message?: string
  error?: string
}

export interface StatusMessage {
  type: 'success' | 'error' | ''
  message: string
}