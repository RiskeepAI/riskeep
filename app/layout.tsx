import type { Metadata, Viewport } from 'next'
import { Archivo, IBM_Plex_Mono } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n/LanguageContext'
import CookieConsent from '@/components/ui/CookieConsent'
import './globals.css'

// Una sola familia para todo; los titulares usan su versión ancha (eje wdth)
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

const SITE_DESCRIPTION =
  'ARIA opera futuros en Bitget por ti, con un stop en cada operación. Pruébala gratis con dinero virtual, sin tarjeta, en Windows o Mac.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.riskeep.com'),
  title: {
    default:  'Riskeep · ARIA, bot de trading para Bitget',
    template: '%s · Riskeep',
  },
  description: SITE_DESCRIPTION,
  keywords: ['bot de trading', 'trading automático', 'bitget', 'futuros cripto', 'gestión de riesgo', 'backtest', 'trading algorítmico'],
  alternates: { canonical: '/' },
  icons: {
    icon: '/images/logo-r.png',
    apple: '/images/logo-r.png',
  },
  openGraph: {
    title: 'Riskeep · ARIA, bot de trading para Bitget',
    description: SITE_DESCRIPTION,
    url: 'https://www.riskeep.com',
    siteName: 'Riskeep',
    locale: 'es_ES',
    alternateLocale: ['en_GB'],
    type: 'website',
    // La imagen la genera app/opengraph-image.tsx (1200×630)
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riskeep · ARIA, bot de trading para Bitget',
    description: SITE_DESCRIPTION,
  },
}

export const viewport: Viewport = { themeColor: '#061230' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${archivo.variable} ${ibmPlexMono.variable}`}>
      <body className="font-body antialiased">
        <LanguageProvider>
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  )
}
