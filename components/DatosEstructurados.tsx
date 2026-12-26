import { SUBSCRIPTIONS_OPEN } from '@/lib/launch'

// Datos estructurados (schema.org) para buscadores: qué es ARIA, en qué
// sistemas funciona y sus precios. Solo hechos verificables.
const availability = SUBSCRIPTIONS_OPEN ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder'
const APP = {
  '@type': 'SoftwareApplication',
  name: 'ARIA',
  alternateName: 'Riskeep ARIA',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Windows 10, Windows 11, macOS 12+',
  url: 'https://www.riskeep.com',
  description:
    'Agente de trading autónomo para Bitget Futures: cripto y, por clase, oro, petróleo, índices y acciones; estrategia de tendencia en velas de 4 horas validada con backtest, calendario de eventos, stop nativo en el exchange y modo demo gratuito.',
  softwareVersion: process.env.NEXT_PUBLIC_ARIA_VERSION ?? '9.4.2',
  image: 'https://www.riskeep.com/images/aria/panel-sencillo-es.webp',
  publisher: { '@id': 'https://www.riskeep.com/#org' },
  offers: [
    { '@type': 'Offer', name: 'Modo demo', price: '0', priceCurrency: 'EUR' },
    { '@type': 'Offer', name: 'Plan mensual', price: '9.99', priceCurrency: 'EUR', availability },
    { '@type': 'Offer', name: 'Plan anual', price: '99.99', priceCurrency: 'EUR', availability },
  ],
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://www.riskeep.com/#org', name: 'Riskeep', url: 'https://www.riskeep.com', logo: 'https://www.riskeep.com/images/logo-r.png', email: 'support@riskeep.com', sameAs: ['https://www.instagram.com/riskeep.app'] },
    { '@type': 'WebSite', name: 'Riskeep', url: 'https://www.riskeep.com', inLanguage: ['es', 'en'], publisher: { '@id': 'https://www.riskeep.com/#org' } },
    APP,
  ],
}

export default function DatosEstructurados() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }} />
}
