import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Recuperar contraseña', alternates: { canonical: '/forgot-password' }, robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
