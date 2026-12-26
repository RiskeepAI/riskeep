'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/Button'
import Tejado from '@/components/noche/Tejado'
import { useT, useHome } from '@/lib/i18n/LanguageContext'

export default function NotFoundContent() {
  const t = useT().auth, home = useHome()
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sky px-6 pb-40 pt-12">
      <Tejado className="absolute inset-x-0 bottom-0" vida="vacia" />
      <div className="relative max-w-md text-center">
        <Link href={home} className="mb-10 inline-flex min-h-11 items-center gap-2.5">
          <Image src="/images/logo-r.png" alt="" width={36} height={36} className="rounded-xl" />
          <span className="text-lg font-bold text-ink">Riskeep</span>
        </Link>
        <p className="font-heading text-8xl font-bold text-ink" aria-hidden>404</p>
        <h1 className="mt-2 text-2xl font-bold">{t.nfTitle}</h1>
        <p className="mb-8 mt-2">{t.nfDesc}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={home}>{t.backHome}</ButtonLink>
          <ButtonLink href="/dashboard" variant="secondary">{t.nfDashboard}</ButtonLink>
        </div>
      </div>
    </main>
  )
}
