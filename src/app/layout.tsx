import './globals.css';

export const metadata = {
  title: 'Foz do Iguaçu - Turismo | Cataratas, Parque das Aves, Itaipu',
  description: 'Descubra Foz do Iguaçu: Cataratas do Iguaçu, Parque das Aves, Usina de Itaipu, Marco das Três Fronteiras. Guia completo de turismo com dicas, passeios e roteiros.',
  keywords: 'Foz do Iguaçu, turismo Foz do Iguaçu, Cataratas do Iguaçu, Parque das Aves, Itaipu, passeios Foz, viagem Foz, turismo Paraná',
  authors: [{ name: 'Foz do Iguaçu Turismo' }],
  openGraph: {
    title: 'Foz do Iguaçu - Turismo',
    description: 'Guia completo de turismo em Foz do Iguaçu',
    url: 'https://seuprojeto.vercel.app',
    siteName: 'Foz do Iguaçu - Turismo',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Cataratas do Iguaçu',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Foz do Iguaçu - Turismo',
    description: 'Guia completo de turismo em Foz do Iguaçu',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}