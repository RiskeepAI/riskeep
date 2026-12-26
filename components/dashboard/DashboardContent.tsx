'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle, FileText, LogOut, Monitor, Apple } from 'lucide-react'
import Tejado from '@/components/noche/Tejado'
import UpgradeButton from './UpgradeButton'
import { SUBSCRIPTIONS_OPEN } from '@/lib/launch'
import CancelButton from './CancelButton'
import { useLang, useT, useHome } from '@/lib/i18n/LanguageContext'

interface Signal { pair: string; action: 'BUY' | 'SELL'; pnl: string; time: string; up: boolean }

const DEMO_SIGNALS: Signal[] = [
  { pair: 'BTC/USDT', action: 'BUY',  pnl: '+2.34%', time: '2m',  up: true  },
  { pair: 'ETH/USDT', action: 'SELL', pnl: '+1.87%', time: '5m',  up: true  },
  { pair: 'SOL/USDT', action: 'BUY',  pnl: '-0.41%', time: '9m',  up: false },
  { pair: 'BNB/USDT', action: 'SELL', pnl: '+3.12%', time: '14m', up: true  },
]

function relTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  const hrs  = Math.floor(mins / 60)
  const days = Math.floor(hrs / 24)
  if (days > 0)  return `${days}d`
  if (hrs  > 0)  return `${hrs}h`
  return `${Math.max(1, mins)}m`
}

/* Últimas operaciones: las reales si ARIA ya ha registrado alguna; si no, un ejemplo */
function Activity() {
  const { lang } = useLang()
  const es = lang === 'es'
  const [signals, setSignals] = useState<Signal[]>(DEMO_SIGNALS)
  const [hasReal, setHasReal] = useState(false)
  const [stats, setStats] = useState<{ winRate: number | null; total: number; pnl7d: number }>({
    winRate: null, total: 0, pnl7d: 0,
  })

  /* Fetch real episodes */
  useEffect(() => {
    fetch('/api/episodes')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data?.episodes?.length) return
        const mapped: Signal[] = data.episodes.map((e: {
          symbol: string; action: string; status: string; pnl_pct: number | null; closed_at: string
        }) => ({
          pair:   e.symbol,
          action: e.action as 'BUY' | 'SELL',
          pnl:    e.pnl_pct != null
            ? `${e.pnl_pct >= 0 ? '+' : ''}${e.pnl_pct.toFixed(2)}%`
            : '—',
          time:   e.closed_at ? relTime(e.closed_at) : '—',
          up:     e.status === 'winner',
        }))
        setSignals(mapped)
        setHasReal(true)
        if (data.stats) setStats(data.stats)
      })
      .catch(() => {/* keep demo */})
  }, [])

  return (
    <section className="border-t border-line py-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="card-title">{hasReal ? (es ? 'Mis operaciones' : 'My trades') : (es ? 'Tus operaciones saldrán aquí' : 'Your trades will show up here')}</h2>
        {!hasReal && <span className="tag">{es ? 'Ejemplo' : 'Sample'}</span>}
      </div>
      {!hasReal && <p className="mt-1 text-base">{es ? 'Los datos reales aparecerán cuando ARIA registre operaciones.' : 'Real data will appear once ARIA records trades.'}</p>}

      <ul className="mt-4 divide-y divide-line text-base text-ink tabular-nums">
        {signals.map((s, i) => (
          <li key={i} className="flex items-center gap-3 py-2.5">
            <span className="flex-1 font-medium">{s.pair}</span>
            <span className="w-16">{s.action === 'BUY' ? (es ? 'Compra' : 'Buy') : (es ? 'Venta' : 'Sell')}</span>
            <span className={`w-20 text-right font-semibold ${s.up ? 'text-ok' : 'text-bad'}`}>{s.pnl}</span>
            <span className="w-10 text-right text-ink-2">{s.time}</span>
          </li>
        ))}
      </ul>

      {hasReal && (
        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            [es ? 'Aciertos' : 'Win rate', stats.winRate != null ? `${stats.winRate}%` : '—'],
            [es ? 'Operaciones' : 'Trades', `${stats.total}`],
            [es ? 'PnL total' : 'Total PnL', `${stats.pnl7d >= 0 ? '+' : ''}${stats.pnl7d.toFixed(1)}%`],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[15px]">{label}</dt>
              <dd className="text-2xl font-bold text-ink tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

function PlanProgress({ periodEnd, plan }: { periodEnd: string | null; plan: string | null }) {
  const t = useT()
  const [pct, setPct]     = useState(0)
  const [valid, setValid] = useState(false)

  useEffect(() => {
    if (!periodEnd) return
    // periodEnd may arrive as a formatted string — try ISO first, then skip
    const end = new Date(periodEnd).getTime()
    if (isNaN(end)) return
    setValid(true)
    const totalMs  = (plan === 'yearly' ? 365 : 30) * 86400000
    const start    = end - totalMs
    const computed = Math.min(100, Math.max(0, ((Date.now() - start) / totalMs) * 100))
    const timer = setTimeout(() => setPct(computed), 400)
    return () => clearTimeout(timer)
  }, [periodEnd, plan])

  if (!valid) return null

  const remaining = 100 - Math.round(pct)

  return (
    <div className="mt-4">
      <p className="text-[15px]">{remaining}% {t.dashboard.periodLeft}</p>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-amber transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${remaining}%` }} />
      </div>
    </div>
  )
}

interface Props {
  name:              string
  email:             string
  isActive:          boolean
  showWelcome:       boolean
  plan:              string | null
  periodEnd:         string | null
  cancelAtPeriodEnd: boolean
  downloadWin:       string
  downloadMac:       string
  downloadGuide:     string
  ariaVersion:       string
}

export default function DashboardContent({
  name, email, isActive, showWelcome,
  plan, periodEnd, cancelAtPeriodEnd,
  downloadWin, downloadMac, downloadGuide, ariaVersion,
}: Props) {
  const t       = useT()
  const home = useHome()
  const planName = plan === 'yearly' ? t.dashboard.planYearly : t.dashboard.planMonthly
  const download = 'flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[10px] px-5 text-[17px] font-semibold transition-colors'

  return (
    <div className="min-h-screen bg-wall">
      <header className="bg-field text-ink">
        <div className="mx-auto max-w-2xl px-6 pb-4 pt-5">
          <div className="flex items-center justify-between">
            <Link href={home} className="flex min-h-11 items-center gap-2.5">
              <Image src="/images/logo-r.png" alt="" width={36} height={36} className="rounded-lg" />
              <span className="text-xl font-bold tracking-tight">Riskeep</span>
            </Link>
            <form action="/api/auth/logout" method="POST">
              <button type="submit" className="flex min-h-11 cursor-pointer items-center gap-2 font-medium hover:underline">
                <LogOut className="h-4 w-4" aria-hidden />{t.dashboard.logout}
              </button>
            </form>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-3xl font-bold tracking-tight">{name}</h1>
              <p className="truncate">{email}</p>
            </div>
            <span className="rounded-md bg-amber px-2.5 py-1 text-sm font-semibold text-dark">{isActive ? t.dashboard.liveMode : t.dashboard.demoMode}</span>
          </div>
        </div>
        <Tejado vida={isActive ? 'llena' : undefined} />
      </header>

      <main id="contenido" tabIndex={-1} className="mx-auto max-w-2xl px-6 pb-16 outline-none">
        {showWelcome && (
          <p className="mt-8 flex items-center gap-3 rounded-[10px] bg-[#14432f] p-4 text-base text-ok">
            <CheckCircle className="h-5 w-5 flex-shrink-0" aria-hidden />{t.dashboard.welcomeBanner.replace('{name}', name)}
          </p>
        )}

        <section className="py-8">
          <h2 className="card-title">{t.dashboard.downloadLabel}</h2>
          <p className="mt-1 text-base">{isActive ? t.dashboard.downloadDescActive : t.dashboard.downloadDescDemo}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={downloadWin} download className={`${download} bg-amber text-dark hover:bg-[#ffc848]`}><Monitor className="h-5 w-5" aria-hidden />{t.dashboard.downloadWin}</a>
            <a href={downloadMac} download className={`${download} bg-amber text-dark hover:bg-[#ffc848]`}><Apple className="h-5 w-5" aria-hidden />{t.dashboard.downloadMac}</a>
          </div>
          <p className="mt-3 text-center text-[15px]">ARIA v{ariaVersion}</p>
          {downloadGuide && (
            <p className="mt-4 flex gap-3 text-base">
              <FileText className="mt-1 h-4 w-4 flex-shrink-0 text-ink" aria-hidden />
              <span><a href={downloadGuide} target="_blank" rel="noopener noreferrer" className="link">{t.dashboard.downloadGuide}</a><br />{t.dashboard.downloadGuideDesc}</span>
            </p>
          )}
        </section>

        <section className="border-t border-line py-8">
          <h2 className="card-title">{t.dashboard.subscriptionLabel}</h2>
          <p className={`mt-1 text-base ${isActive ? 'font-semibold text-ink' : ''}`}>
            {isActive ? t.dashboard.planActive.replace('{plan}', planName) : t.dashboard.noSubscription}
          </p>
          {periodEnd && <p className="text-base">{cancelAtPeriodEnd ? t.dashboard.cancelsOn : t.dashboard.renewsOn} {periodEnd}</p>}
          {isActive && periodEnd && <PlanProgress periodEnd={periodEnd} plan={plan} />}
          {isActive && !cancelAtPeriodEnd && <div className="mt-5"><CancelButton /></div>}
          {isActive && cancelAtPeriodEnd && <p className="mt-4 text-base text-bad">{t.dashboard.cancelPendingNotice.replace('{date}', periodEnd ?? '')}</p>}

          {!isActive && (
            <div className="mt-5 rounded-[14px] bg-soft p-6">
              <h3 className="font-semibold text-ink">{t.dashboard.upgradePaperTitle}</h3>
              <p className="mt-1 text-base">{SUBSCRIPTIONS_OPEN ? t.dashboard.upgradePaperDesc : t.dashboard.upgradeSoonDesc}</p>
              {SUBSCRIPTIONS_OPEN ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <UpgradeButton plan="monthly" label={t.dashboard.upgradeMonthly} />
                  <UpgradeButton plan="yearly" label={t.dashboard.upgradeYearly} recommended />
                </div>
              ) : (
                <p className="mt-3 font-semibold text-ink">{t.pricing.comingSoon.title}</p>
              )}
            </div>
          )}
        </section>

        <Activity />
      </main>
    </div>
  )
}
