'use client'

/* Piezas interactivas de la página /aria: índice fijo con la
   sección activa, operación de ejemplo dibujada y calculadora de riesgo. Todas respetan
   prefers-reduced-motion (sin movimiento, todo visible). */

import { useEffect, useRef, useState } from 'react'

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* ── Índice fijo bajo el menú, con la sección visible resaltada ─────────── */
export function StickyToc({ items, label, className = '' }: { items: ReadonlyArray<readonly [string, string]>; label: string; className?: string }) {
  const [active, setActive] = useState('')
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [items])

  // En móvil la barra se desplaza sola para que se vea la sección activa
  useEffect(() => {
    const c = box.current
    const el = c?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (c && el) c.scrollTo({ left: el.offsetLeft - c.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label={label} className={`sticky top-[70px] z-40 border-y border-line bg-wall ${className}`}>
      <div ref={box} className="wrap flex sm:justify-center gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(([id, text]) => (
          <a key={id} href={`#${id}`} data-id={id} aria-current={active === id ? 'true' : undefined}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
              active === id ? 'border-transparent bg-ink/8 text-ink' : 'border-transparent text-ink-2 hover:text-ink'}`}>
            {text}
          </a>
        ))}
      </div>
      <span className="avance" aria-hidden />
    </nav>
  )
}

/* ── Operación de ejemplo: precio, stop inicial y stop que sigue ────────────
   Ilustrativa: acaba en +2,5R, lo que gana de media una operación ganadora del backtest. */
const EX_PRICE = [100, 99.2, 100.8, 101.5, 100.6, 102.4, 103.4, 102.7, 104.5, 105.9, 105.3, 107.2, 108.6, 108.0,
  110.4, 111.7, 111.1, 113.2, 114.6, 114.1, 115.7, 114.9, 113.9, 114.5, 112.9, 111.8, 110.9, 109.5]
const EX_STOP0 = 96.2
const EX_TRAIL_GAP = 6.2              // 4 × ATR
const EX_TRAIL = EX_PRICE.map((_, i) => Math.max(EX_STOP0, Math.max(...EX_PRICE.slice(0, i + 1)) - EX_TRAIL_GAP))

export function ExampleTrade({ labels, steps, locale }: {
  labels: { price: string; entry: string; stop: string; trail: string; exit: string }
  steps: ReadonlyArray<readonly [string, string]>; locale: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [drawn, setDrawn] = useState(false)
  useEffect(() => {
    if (reducedMotion()) { setDrawn(true); return }
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn(true); obs.disconnect() } }, { threshold: 0.35 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const W = 640, H = 270, PL = 44, PR = 92, PT = 16, PB = 22
  const lo = 94, hi = 118, n = EX_PRICE.length
  const x = (i: number) => PL + (i / (n - 1)) * (W - PL - PR)
  const y = (v: number) => PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB)
  const line = EX_PRICE.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const trail = EX_TRAIL.map((v, i) => `${i ? `L${x(i).toFixed(1)},${y(EX_TRAIL[i - 1]).toFixed(1)} L` : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const f = (v: number) => v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const draw = (delay: number, dur = 1.6): React.CSSProperties => ({
    strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1, transition: `stroke-dashoffset ${dur}s ease ${delay}s`,
  })
  const fade = (delay: number): React.CSSProperties => ({ opacity: drawn ? 1 : 0, transition: `opacity 0.5s ease ${delay}s` })
  const last = n - 1

  return (
    <div ref={ref} className="grid items-center gap-8 lg:grid-cols-[5fr_2fr] lg:gap-10">
      <div className="rounded-[14px] bg-sky p-4 ring-1 ring-white/20 sm:p-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={steps.map(s => s[1]).join(' ')}>
          {[96, 103, 110, 117].map(v => (
            <g key={v}>
              <line x1={PL} x2={W - PR} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />
              <text x={PL - 8} y={y(v) + 5} textAnchor="end" className="fill-[#8fa3c4] text-[24px] sm:text-[13px]">{v}</text>
            </g>
          ))}
          {/* Zona de riesgo (1R) entre la entrada y el stop inicial */}
          <rect x={x(0)} y={y(100)} width={W - PL - PR} height={y(EX_STOP0) - y(100)} fill="rgba(248,113,113,0.07)" style={fade(0.2)} />
          <line x1={x(0)} x2={W - PR} y1={y(100)} y2={y(100)} stroke="rgba(148,163,184,0.45)" strokeDasharray="4 4" style={fade(0.1)} />
          <line x1={x(0)} x2={W - PR} y1={y(EX_STOP0)} y2={y(EX_STOP0)} stroke="rgba(248,113,113,0.7)" strokeDasharray="4 4" style={fade(0.3)} />
          <text x={W - PR + 6} y={y(100) + 4} fontSize="11" className="fill-slate-400 hidden sm:block" style={fade(0.1)}>{labels.entry} 100</text>
          <text x={W - PR + 6} y={y(EX_STOP0) + 4} fontSize="11" className="fill-red-400 hidden sm:block" style={fade(0.3)}>{labels.stop}</text>
          <text x={x(0) + 6} y={(y(100) + y(EX_STOP0)) / 2 + 5} className="fill-red-300/80 text-[24px] sm:text-[13px]" style={fade(0.4)}>1R</text>

          <path d={trail} pathLength={1} fill="none" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="1" style={draw(0.9, 2)} />
          <path d={line} pathLength={1} fill="none" stroke="#22C55E" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" style={draw(0.5, 2)} />

          <circle cx={x(0)} cy={y(100)} r="4.5" fill="#22C55E" style={fade(0.4)} />
          <circle cx={x(last)} cy={y(EX_TRAIL[last])} r="5" fill="#F59E0B" stroke="#0A0F1E" strokeWidth="2" style={fade(2.6)} />
          <text x={x(last) + 9} y={y(EX_TRAIL[last]) - 14} fontSize="12" fontWeight="600" className="fill-amber-300 hidden sm:block" style={fade(2.7)}>
            {labels.exit} {f(EX_TRAIL[last])}
          </text>
          <text x={x(last) + 9} y={y(EX_TRAIL[last]) + 4} fontWeight="700" className="fill-green-400 text-[26px] sm:text-[15px]" style={fade(2.8)}>
            +{f((EX_TRAIL[last] - 100) / (100 - EX_STOP0))}R
          </text>
          <text x={x(14) + 10} y={y(EX_TRAIL[14]) + 26} fontSize="11" className="fill-amber-400/90 hidden sm:block" style={fade(1.8)}>{labels.trail}</text>
        </svg>
        <div className="flex flex-wrap gap-4 mt-2 text-sm">
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-green-500 rounded" />{labels.price}</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-red-400 rounded" />{labels.stop}</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-amber-400 rounded" />{labels.trail}</span>
        </div>
      </div>
      <ol className="space-y-5">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-3" style={fade(0.4 + i * 0.6)}>
            <span className="flex-shrink-0 h-8 w-8 rounded-full bg-sky text-[15px] font-bold text-amber flex items-center justify-center">{i + 1}</span>
            <div>
              <p className="font-semibold text-[var(--text)]">{t}</p>
              <p className="text-base opacity-85">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ── Calculadora: qué suponen las cifras del backtest en tu cuenta ──────── */
export function RiskCalc({ t, locale, expR, ddR, streak }: {
  t: { title: string; sub: string; capital: string; risk: string; oneR: string; avg: string; streak: string; dd: string; note: string; windows: string }
  locale: string; expR: number; ddR: number; streak: number
}) {
  const [capital, setCapital] = useState(1000)
  const [risk, setRisk] = useState(0.3)
  const oneR = capital * risk / 100
  const eur = (v: number) => v.toLocaleString(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: Math.abs(v) < 100 ? 2 : 0 })
  const pct = (v: number) => `${v.toLocaleString(locale, { maximumFractionDigits: 1 })} %`
  const off = Math.min(40, Math.round(risk * ddR / 2.5)) // 40 ventanas de un 2,5 %
  const rows = [
    { l: t.oneR, v: eur(oneR), c: 'text-ink' },
    { l: t.avg.replace('{exp}', expR.toLocaleString(locale, { maximumFractionDigits: 2 })), v: `+${eur(oneR * expR)}`, c: 'text-ok' },
    { l: t.streak.replace('{n}', String(streak)), v: `−${eur(oneR * streak)}`, sub: pct(risk * streak), c: 'text-bad' },
    { l: t.dd.replace('{dd}', ddR.toLocaleString(locale, { maximumFractionDigits: 1 })), v: `−${eur(oneR * ddR)}`, sub: pct(risk * ddR), c: 'text-bad' },
  ]
  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="card-title">{t.title}</h3>
      <p className="text-sm text-ink-2 mt-1">{t.sub}</p>
      <div className="grid sm:grid-cols-2 gap-5 mt-5">
        <label className="block">
          <span className="flex justify-between text-sm text-ink-2"><span>{t.capital}</span><b className="text-ink">{eur(capital)}</b></span>
          <input type="range" min={200} max={20000} step={100} value={capital} onChange={e => setCapital(+e.target.value)}
            className="w-full mt-2 accent-amber cursor-pointer" />
        </label>
        <label className="block">
          <span className="flex justify-between text-sm text-ink-2"><span>{t.risk}</span><b className="text-ink">{pct(risk)}</b></span>
          <input type="range" min={0.1} max={1} step={0.05} value={risk} onChange={e => setRisk(+e.target.value)}
            className="w-full mt-2 accent-amber cursor-pointer" />
        </label>
      </div>
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        {rows.map(r => (
          <div key={r.l} className="flex flex-col-reverse justify-end panel-in p-3">
            <dt className="text-sm text-ink-2 mt-0.5 leading-snug">{r.l}</dt>
            <dd className={`text-lg font-semibold ${r.c}`}>{r.v}{r.sub && <span className="text-sm text-ink-2 font-normal ml-1.5">{r.sub}</span>}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 grid grid-cols-10 gap-1.5 border-t-4 border-amber bg-wall p-3 sm:grid-cols-[repeat(20,1fr)] sm:gap-2 sm:p-4" aria-hidden>
        {Array.from({ length: 40 }, (_, i) => <i key={i} className={`aspect-[5/4] transition-colors duration-300 ${i < 40 - off ? 'bg-lit' : 'bg-[#1d3a6e]'}`} />)}
      </div>
      <p className="mt-3 text-base">{t.windows.replace('{off}', pct(risk * ddR))}</p>
      <p className="text-sm text-ink-2 mt-3">{t.note}</p>
    </div>
  )
}
