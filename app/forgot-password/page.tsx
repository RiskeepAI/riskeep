'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useT, useHome, useLang } from '@/lib/i18n/LanguageContext'
import Tejado from '@/components/noche/Tejado'

export default function ForgotPasswordPage() {
  const t = useT()
  const home = useHome()
  const { lang } = useLang()
  const [email, setEmail]     = useState('')
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res  = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).catch(() => null)

    if (!res?.ok) {
      const data = await res?.json().catch(() => ({}))
      setError(res?.status === 429 ? t.auth.errMany : lang === 'es' && data?.error ? String(data.error) : res ? t.auth.errGeneric : t.auth.errNetwork)
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
  }

  return (
    <div className="entrada relative flex min-h-screen items-center justify-center overflow-hidden bg-sky px-6 pb-40 pt-12">
      <Tejado className="absolute inset-x-0 bottom-0" vida="formulario" />
      <div className="relative w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <Link href={home} className="inline-flex items-center gap-2 mb-4 group">
            <Image src="/images/logo-r.png" alt="Riskeep" width={32} height={32} className="rounded-lg group-hover:scale-105 transition-transform" />
            <span className="text-ink font-bold text-lg">Riskeep</span>
          </Link>
          <h1 className="text-2xl font-bold text-ink">{t.auth.forgotTitle}</h1>
          <p className="text-ink text-sm">{t.auth.forgotSubtitle}</p>
        </div>

        {sent ? (
          <div className="p-5 rounded-xl bg-green-500/10 border border-green-500/20 text-ok text-sm text-center space-y-2">
            <p className="font-medium">{t.auth.forgotSuccessTitle}</p>
            <p className="text-ok">{t.auth.forgotSuccessDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-ink">{t.auth.forgotEmailLabel}</label>
              <input
                id="email"
                autoComplete="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="w-full px-4 py-3 rounded-[10px] bg-wall border border-ink/40 text-ink placeholder-ink-2 focus:outline-none focus:border-amber transition-all text-sm"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-bad bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-amber text-dark hover:bg-[#ffc848] font-medium transition-opacity disabled:opacity-50"
            >
              {loading ? t.auth.forgotSending : t.auth.forgotButton}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-ink">
          <Link href="/login" className="link">
            {t.auth.forgotBack}
          </Link>
        </p>
      </div>
    </div>
  )
}
