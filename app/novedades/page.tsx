import type { Metadata } from 'next'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import NovedadesContent from '@/components/novedades/NovedadesContent'

const DESCRIPTION =
  'Todas las versiones de ARIA explicadas sin tecnicismos: qué es nuevo, qué mejora, qué se ha corregido y qué viene después.'

export const metadata: Metadata = {
  title: 'Novedades de ARIA',
  description: DESCRIPTION,
  alternates: { canonical: '/novedades' },
  openGraph: { title: 'Novedades de ARIA · Riskeep', description: DESCRIPTION, url: 'https://www.riskeep.com/novedades', type: 'article', images: '/opengraph-image' },
}

export default function NovedadesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <NovedadesContent />
      <Footer />
    </div>
  )
}
