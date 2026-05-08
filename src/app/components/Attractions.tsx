'use client'

import { Attraction } from './types'

const attractions: Attraction[] = [
  {
    id: 1,
    name: 'Cataratas do Iguaçu',
    description: 'Quedas d\'água majestosas, trilhas e o famoso "Garganta do Diabo". Acesso pelo Parque Nacional do Iguaçu.',
    image: '/images/cataratas.png'
  },
  {
    id: 2,
    name: 'Usina de Itaipu',
    description: 'Uma das maiores hidrelétricas do mundo, com tour noturno iluminado e vista espetacular da barragem.',
    image: '/images/itaipu.png'
  },
  {
    id: 3,
    name: 'Parque das Aves',
    description: 'Viveiro imenso com araras, tucanos e borboletas. Experiência de imersão na mata atlântica.',
    image: '/images/parque_aves.png'
  },
  {
    id: 4,
    name: 'Marco das Três Fronteiras',
    description: 'Encontro visual do Brasil, Argentina e Paraguai. À noite, show de luzes e danças típicas.',
    image: '/images/marco.png'
  },
  {
    id: 5,
    name: 'Templo Budista Chen Tien',
    description: 'Local de paz e meditação com mais de 120 estátuas, incluindo um Buda gigante de 7 metros de altura.',
    image: '/images/templo_budista.png'
  }
]

export default function Attractions() {
  return (
    <div className="container">
      <h2 className="section-title">🗺️ Principais Atrações</h2>
      <div className="grid">
        {attractions.map((attraction) => (
          <div key={attraction.id} className="attraction-card">
            <img
              src={attraction.image}
              alt={attraction.name}
              className="attraction-image"
            />
            <h3 className="attraction-title">{attraction.name}</h3>
            <p className="attraction-description">{attraction.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}