import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { StructuredData } from '@/components/seo/StructuredData'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów',
  description:
    'Profesjonalne nagłośnienie, oświetlenie sceniczne i produkcja wydarzeń. Obsługa koncertów, festiwali i eventów. Warszawa i cała Polska.',
  keywords: [
    'nagłośnienie',
    'oświetlenie sceniczne',
    'produkcja eventów',
    'wynajem sprzętu',
    'obsługa techniczna',
  ],
  openGraph: {
    title: 'Astral Concert – profesjonalna obsługa techniczna',
    description: 'Profesjonalne nagłośnienie, oświetlenie sceniczne i produkcja wydarzeń.',
    images: ['/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astral Concert',
    description: 'Profesjonalna obsługa techniczna eventów',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <head>
        <StructuredData />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

