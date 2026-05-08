import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Malaki Track · Vois ton profit réel',
  description: 'Centralise tes ventes, livreurs et publicités. Vois ton profit réel. Prends les bonnes décisions.',
  keywords: 'e-commerce, profit, analytics, Bénin, Afrique, Shopify, WooCommerce, YouCan',
  openGraph: {
    title: 'Malaki Track · Vois ton profit réel',
    description: 'La plateforme analytics pour les e-commerçants d\'Afrique de l\'Ouest.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
