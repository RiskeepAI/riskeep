import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Verificar correo', alternates: { canonical: '/auth/verify' }, robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
