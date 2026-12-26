import type { Metadata } from 'next'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import AriaPageContent from '@/components/aria/AriaPageContent'

const DESCRIPTION =
  'Cómo funciona ARIA paso a paso: cuándo entra, cómo pone el stop, qué riesgo toma y qué hace la IA. Con su backtest completo, también las pérdidas.'

export const metadata: Metadata = {
  title: 'Cómo funciona ARIA',
  description: DESCRIPTION,
  alternates: { canonical: '/aria' },
  openGraph: { title: 'Cómo funciona ARIA · Riskeep', description: DESCRIPTION, url: 'https://www.riskeep.com/aria', type: 'article', images: '/opengraph-image' },
}

export default function AriaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AriaPageContent />
      <Footer />
    </div>
  )
}
