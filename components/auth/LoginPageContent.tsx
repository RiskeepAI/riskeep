'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Suspense } from 'react'
import { Lock } from 'lucide-react'
import LoginForm from './LoginForm'
import { SUBSCRIPTIONS_OPEN } from '@/lib/launch'
import { useT, useHome } from '@/lib/i18n/LanguageContext'
import Tejado from '@/components/noche/Tejado'

export default function LoginPageContent() {
  const searchParams = useSearchParams()
  const t = useT()
  const home = useHome()
  // Con las suscripciones cerradas, ?plan= se ignora: es un login normal
  const plan = SUBSCRIPTIONS_OPEN ? searchParams.get('plan') as 'monthly' | 'yearly' | null : null
  const hasError = searchParams.get('error') === 'link_expired'

  const planLabel =
    plan === 'yearly'  ? t.auth.planYearly  :
    plan === 'monthly' ? t.auth.planMonthly : null

  return (
    <div className="entrada relative flex min-h-screen items-center justify-center overflow-hidden bg-sky px-6 pb-40 pt-12">
      <Tejado className="absolute inset-x-0 bottom-0" vida="formulario" />

      <div className="relative w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <Link href={home} className="inline-flex items-center gap-2.5 mb-4 group">
            <Image src="/images/logo-r.png" alt="Riskeep" width={36} height={36} className="rounded-xl group-hover:scale-105 transition-transform" />
            <span className="font-heading text-ink font-bold text-xl tracking-tight">Riskeep</span>
          </Link>
          <h1 className="font-heading text-2xl font-bold text-ink">
            {planLabel ? t.auth.loginTitlePlan : t.auth.loginTitle}
          </h1>
          <p className="text-ink text-sm">
            {planLabel ? `${t.auth.planSelected}: ${planLabel}` : t.auth.loginSubtitle}
          </p>
        </div>

        {planLabel && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/8 border border-amber-500/20 text-ink text-sm">
            <Lock className="w-4 h-4 flex-shrink-0" />
            <span>{t.auth.loginPlanBanner}</span>
          </div>
        )}

        {hasError && (
          <p className="text-sm text-bad bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-center">
            {t.auth.loginLinkExpired}
          </p>
        )}

        <div className="p-8 rounded-[14px] bg-soft">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-sm text-ink">
          {t.auth.loginNoAccount}{' '}
          <Link
            href={plan ? `/register?plan=${plan}` : '/register'}
            className="link"
          >
            {t.auth.loginRegisterLink}
          </Link>
        </p>
      </div>
    </div>
  )
}
