'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { useT, useHome } from '@/lib/i18n/LanguageContext'
import Tejado from '@/components/noche/Tejado'

export default function ResetPasswordPage() {
  const router = useRouter()
  const t = useT()
  const home = useHome()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (password !== confirm) {
      setError(t.auth.registerErrMatch)
      return
    }
    if (password.length < 8) {
      setError(t.auth.registerErrShort)
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      setError(t.auth.resetErr)
      setLoading(false)
      return
    }

    router.push('/dashboard')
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
          <h1 className="text-2xl font-bold text-ink">{t.auth.resetTitle}</h1>
          <p className="text-ink text-sm">{t.auth.resetSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-ink">{t.auth.resetTitle}</label>
            <input
              id="password"
              autoComplete="new-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-[10px] bg-wall border border-ink/40 text-ink placeholder-ink-2 focus:outline-none focus:border-amber transition-all text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="confirm" className="text-sm font-medium text-ink">{t.auth.registerConfirm}</label>
            <input
              id="confirm"
              autoComplete="new-password"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-amber text-dark hover:bg-[#ffc848] font-medium transition-opacity disabled:opacity-50"
          >
            {loading ? t.auth.resetSaving : t.auth.resetButton}
          </button>
        </form>
      </div>
    </div>
  )
}
