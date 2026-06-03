import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://igreja-sao-sebastiao.vercel.app'),
  title: {
    default: 'Paróquia São Sebastião — Ponte Nova/MG',
    template: '%s | Paróquia São Sebastião',
  },
  description:
    'A Igreja São Sebastião tem sido um farol de fé e esperança para a comunidade de Ponte Nova, MG.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Paróquia São Sebastião',
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    shortcut: '/icon-192.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="pt-BR">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          <link
            href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Open+Sans:wght@400;600&display=swap"
            rel="stylesheet"
          />
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
          />
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#861F28" />
        </head>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
