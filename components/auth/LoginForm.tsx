'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { SUBSCRIPTIONS_OPEN } from '@/lib/launch'
import { useT } from '@/lib/i18n/LanguageContext'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useT()
  const plan = SUBSCRIPTIONS_OPEN ? searchParams.get('plan') as 'monthly' | 'yearly' | null : null

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res  = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).catch(() => null)
    const data = await res?.json().catch(() => ({}))

    if (!res?.ok) {
      const message = String(data?.error ?? '')
      if (message.toLowerCase().includes('email not confirmed')) {
        setError(t.auth.loginErrConfirm)
      } else if (!res || res.status >= 500) {
        setError(res ? t.auth.errGeneric : t.auth.errNetwork)
      } else if (res.status === 429) {
        setError(t.auth.errMany)
      } else {
        setError(t.auth.loginErrWrong)
      }
      setLoading(false)
      return
    }

    // If user came from pricing, redirect straight to Stripe
    if (plan === 'monthly' || plan === 'yearly') {
      try {
        const res = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan }),
        })
        const { url } = await res.json()
        if (url) { window.location.href = url; return }
      } catch {
        // on error, fall through to dashboard
      }
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-ink-2">{t.auth.loginEmail}</label>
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

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-medium text-ink-2">{t.auth.loginPassword}</label>
          <Link href="/forgot-password" className="text-sm link">
            {t.auth.loginForgot}
          </Link>
        </div>
        <input
          id="password"
          autoComplete="current-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          className="w-full px-4 py-3 rounded-[10px] bg-wall border border-ink/40 text-ink placeholder-ink-2 focus:outline-none focus:border-amber transition-all text-sm"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-bad bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" loading={loading}>
        {plan ? t.auth.loginButtonPlan : t.auth.loginButton}
      </Button>
    </form>
  )
}
