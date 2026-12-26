'use client'

import Link from 'next/link'
import { Mail } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import Tejado from '@/components/noche/Tejado'
import { useT, useHome } from '@/lib/i18n/LanguageContext'

export default function VerifyContent({ email, plan }: { email: string | null; plan?: string }) {
  const t = useT().auth, home = useHome()
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sky px-6 pb-40 pt-12">
      <Tejado className="absolute inset-x-0 bottom-0" vida="llena" />
      <div className="relative w-full max-w-md">
        <div className="panel space-y-7 p-8 sm:p-10">
          <div className="space-y-3 text-center">
            <Mail className="mx-auto h-10 w-10 text-lit" aria-hidden />
            <h1 className="text-2xl font-bold sm:text-3xl">{t.verifyTitle}</h1>
            <p>{email ? t.verifySentTo : t.verifySent}</p>
            {email && <p className="break-all font-semibold text-ink">{email}</p>}
          </div>
          <ol className="space-y-3">
            {t.verifySteps.map((s, i) => (
              <li key={s} className="flex gap-3"><span className="w-4 flex-none font-bold text-lit" aria-hidden>{i + 1}</span><span>{s}</span></li>
            ))}
          </ol>
          <div className="flex flex-col gap-3">
            <ButtonLink href={plan ? `/login?plan=${encodeURIComponent(plan)}` : '/login'}>{plan ? t.verifyDonePlan : t.verifyDone}</ButtonLink>
            <ButtonLink href={home} variant="secondary">{t.backHome}</ButtonLink>
          </div>
          <p className="text-center text-base">{t.verifyMissing}</p>
        </div>
        <p className="mt-6 text-center">{t.verifyHelp} <Link href="mailto:support@riskeep.com" className="link">{t.verifySupport}</Link></p>
      </div>
    </main>
  )
}
