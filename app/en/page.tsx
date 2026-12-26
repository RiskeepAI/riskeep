import type { Metadata } from 'next'
import DatosEstructurados from '@/components/DatosEstructurados'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import Portada from '@/components/noche/Portada'
import '@/components/noche/noche.css'

const TITLE = 'Trading bot for Bitget with a stop and free demo | ARIA'
const DESCRIPTION = 'ARIA trades Bitget futures for you, with a stop on every trade. Try it free with virtual money, no card, on Windows or Mac.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/en', languages: { es: '/', en: '/en', 'x-default': '/' } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.riskeep.com/en', siteName: 'Riskeep', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function HomeEnPage() {
  return <><DatosEstructurados /><Navbar /><Portada lang="en" /><Footer /></>
}
