import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Información legal',
  description: 'Aviso de riesgo, términos, privacidad y cookies de Riskeep y ARIA.',
  alternates: { canonical: '/legal' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
