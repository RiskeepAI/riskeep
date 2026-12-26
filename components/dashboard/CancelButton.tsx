'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/LanguageContext'

export default function CancelButton() {
  const router = useRouter()
  const t = useT()
  const { lang } = useLang()
  const [step, setStep]       = useState<'idle' | 'confirm' | 'loading' | 'done'>('idle')
  const [error, setError]     = useState('')

  async function handleCancel() {
    setStep('loading')
    setError('')
    try {
      const res = await fetch('/api/subscription/cancel', { method: 'POST' })
      const data = await res.json()
      if (!res.ok) {
        setError(lang === 'es' && data.error ? data.error : t.auth.errGeneric)
        setStep('confirm')
        return
      }
      setStep('done')
      // Refresh server data after a short delay so Stripe webhook has time to fire
      setTimeout(() => router.refresh(), 1500)
    } catch {
      setError(t.auth.errNetwork)
      setStep('confirm')
    }
  }

  if (step === 'done') {
    return (
      <p className="text-base text-ink">
        {t.dashboard.cancelDone}
      </p>
    )
  }

  if (step === 'confirm' || step === 'loading') {
    return (
      <div className="rounded-[14px] bg-soft p-5 space-y-3">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-bad flex-shrink-0 mt-1" />
          <p className="text-base text-ink">
            {t.dashboard.cancelInfo}
          </p>
        </div>
        {error && (
          <p className="text-base text-bad" role="alert">{error}</p>
        )}
        <div className="flex gap-2">
          <button
            onClick={handleCancel}
            disabled={step === 'loading'}
            className="flex items-center gap-2 min-h-11 cursor-pointer px-4 rounded-[10px] bg-red-700 text-white font-semibold hover:bg-red-800 transition-colors disabled:opacity-50"
          >
            {step === 'loading' ? (
              <>
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {t.dashboard.canceling}
              </>
            ) : (
              t.dashboard.cancelYes
            )}
          </button>
          <button
            onClick={() => { setStep('idle'); setError('') }}
            disabled={step === 'loading'}
            className="min-h-11 cursor-pointer px-4 rounded-[10px] border border-ink/45 text-ink font-semibold hover:bg-ink/8 transition-colors disabled:opacity-50"
          >
            {t.dashboard.cancelNo}
          </button>
        </div>
      </div>
    )
  }

  // idle
  return (
    <button
      onClick={() => setStep('confirm')}
      className="link min-h-11 cursor-pointer text-base"
    >
      {t.dashboard.cancelLink}
    </button>
  )
}
