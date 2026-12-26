import { Suspense } from 'react'
import RegisterPageContent from '@/components/auth/RegisterPageContent'

export const metadata = {
  title: 'Crear cuenta gratis',
  description: 'Crea tu cuenta de Riskeep y prueba ARIA gratis en demo, con dinero virtual y sin tarjeta.',
  alternates: { canonical: '/register' },
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterPageContent />
    </Suspense>
  )
}
