'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Suspense } from 'react'
import RegisterForm from './RegisterForm'
import { useT, useHome } from '@/lib/i18n/LanguageContext'
import Tejado from '@/components/noche/Tejado'

export default function RegisterPageContent() {
  const t = useT()
  const home = useHome()

  return (
    <div className="entrada relative flex min-h-screen items-center justify-center overflow-hidden bg-sky px-6 pb-40 pt-12">
      <Tejado className="absolute inset-x-0 bottom-0" vida="formulario" />

      <div className="relative w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <Link href={home} className="inline-flex items-center gap-2.5 mb-4 group">
            <Image src="/images/logo-r.png" alt="Riskeep" width={36} height={36} className="rounded-xl group-hover:scale-105 transition-transform" />
            <span className="font-heading text-ink font-bold text-xl tracking-tight">Riskeep</span>
          </Link>
          <h1 className="font-heading text-2xl font-bold text-ink">{t.auth.registerTitle}</h1>
          <p className="text-ink text-sm">{t.auth.registerSubtitle}</p>
        </div>

        <div className="p-8 rounded-[14px] bg-soft">
          <Suspense>
            <RegisterForm />
          </Suspense>
        </div>

        <p className="text-center text-sm text-ink">
          {t.auth.registerHasAccount}{' '}
          <Link href="/login" className="link">
            {t.auth.registerLoginLink}
          </Link>
        </p>
      </div>
    </div>
  )
}
