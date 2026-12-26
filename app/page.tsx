import type { Metadata } from 'next'
import DatosEstructurados from '@/components/DatosEstructurados'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import Portada from '@/components/noche/Portada'
import '@/components/noche/noche.css'

const TITLE = 'Bot de trading para Bitget con stop y demo gratis | ARIA'
const DESCRIPTION = 'ARIA opera futuros en Bitget por ti, con un stop en cada operación. Pruébala gratis con dinero virtual, sin tarjeta, en Windows o Mac.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/', languages: { es: '/', en: '/en', 'x-default': '/' } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.riskeep.com', siteName: 'Riskeep', locale: 'es_ES', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function HomePage() {
  return <><DatosEstructurados /><Navbar /><Portada lang="es" /><Footer /></>
}
