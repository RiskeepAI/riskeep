'use client'

import { useState } from 'react'
import { useT } from '@/lib/i18n/LanguageContext'

interface Props {
  plan: 'monthly' | 'yearly'
  label: string
  recommended?: boolean
}

export default function UpgradeButton({ plan, label, recommended }: Props) {
  const t = useT()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      const { url } = await res.json()
      if (url) { window.location.href = url; return }
      setLoading(false)
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  if (recommended) {
    return (
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[10px] bg-amber px-4 py-3 font-semibold text-dark transition-colors hover:bg-[#ffc848] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            {t.dashboard.redirecting}
          </span>
        ) : (
          <>
            <span className="flex items-center gap-1.5">
              {label}
            </span>
            <span className="text-sm font-normal">{t.dashboard.upgradeBadge}</span>
          </>
        )}
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-ink/45 px-4 py-3 font-semibold text-ink transition-colors hover:bg-ink/8 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
          {t.dashboard.redirecting}
        </span>
      ) : (
        label
      )}
    </button>
  )
}
