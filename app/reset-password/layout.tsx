import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Nueva contraseña', alternates: { canonical: '/reset-password' }, robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
