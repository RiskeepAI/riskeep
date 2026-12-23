'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShieldCheck, TrendingUp, Sparkles, Play } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import AnimateIn from '@/components/ui/AnimateIn'
import ParticleCanvas from '@/components/ui/ParticleCanvas'
import { WordReveal, Tilt3D } from '@/components/ui/Motion'
import { useT, useLang } from '@/lib/i18n/LanguageContext'
import panelEs from '@/public/images/aria/panel-sencillo-es.webp'
import panelEn from '@/public/images/aria/panel-sencillo-en.webp'

/* Capturas reales de ARIA 9.4.2 en modo Sencillo (2880×1720), con capital y
   operaciones de ejemplo */
const PANEL = { es: panelEs, en: panelEn }

/* Mismas operaciones de ejemplo que la captura */
const OPEN_POSITIONS = [
  { symbol: 'BTC/USDT', side: 'SHORT' as const, entry: '$49,627' },
  { symbol: 'XAU/USDT', side: 'LONG'  as const, entry: '$3,576'  },
]

/* Versión para el móvil: el panel completo no se puede leer en 390 px, así
   que solo salen el saldo, el resultado del día y las posiciones. */
function MobilePreview({ t }: { t: ReturnType<typeof useT> }) {
  return (
    <div className="rounded-2xl border border-green-500/20 bg-[#040e1f] p-4 text-left shadow-2xl shadow-black/60">
      <div className="flex items-center justify-between">
        <span className="font-heading font-bold text-white">ARIA</span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/25">Demo</span>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
          <div className="text-xs text-slate-400">{t.hero.dashCapital}</div>
          <div className="text-xl font-bold text-white mt-1 tabular-nums">$10,000</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
          <div className="text-xs text-slate-400">{t.hero.dashPnlToday}</div>
          <div className="text-xl font-bold text-green-400 mt-1 tabular-nums">+$18.40</div>
        </div>
      </div>
      <div className="text-xs text-slate-400 mt-4 mb-2">{t.hero.dashOpenPos}</div>
      <ul className="space-y-2">
        {OPEN_POSITIONS.map(({ symbol, side, entry }) => (
          <li key={symbol} className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
            <div>
              <div className="text-sm font-semibold text-white">{symbol}</div>
              <div className="text-xs text-slate-400">{t.hero.dashEntry} {entry}</div>
            </div>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${side === 'SHORT'
              ? 'bg-red-500/15 text-red-300 border-red-500/30' : 'bg-green-500/15 text-green-300 border-green-500/30'}`}>{side}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-400 mt-3">{t.hero.exampleNote}</p>
    </div>
  )
}

/* ── Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const t = useT()
  const { lang } = useLang()

  // La insignia aparece cuando termina de entrar la primera línea del titular
  const badgeDelay = t.hero.headline1.split(' ').length * 80 + 200

  return (
    <section className="relative min-h-screen px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Hero image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
          style={{ backgroundImage: "url('/images/hero-bg-v3.webp')" }}
        />
        {/* Overlay to keep text readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E]/60 via-[#0A0F1E]/40 to-[#0A0F1E]/80" />
        <ParticleCanvas className="opacity-40" />
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-violet-600/10 rounded-full blur-[160px]"/>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/7 rounded-full blur-[140px]"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-600/4 rounded-full blur-[120px]"/>
      </div>

      {/* Sticky content container */}
      <div className="sticky top-0 min-h-screen flex items-center pt-24 lg:pt-28 pb-12 lg:pb-16">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[5fr_6fr] gap-12 items-center">

          {/* ── Left: Copy ── */}
          <AnimateIn immediate animation="fade-right" className="space-y-8 text-center lg:text-left">
            <div
              style={{ animationDelay: `${badgeDelay}ms` }}
              className="badge-reveal inline-block"
            >
              <Link href="/novedades" className="hover:brightness-125 transition">
                <Badge variant="gold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"/>
                  {t.hero.badge}
                </Badge>
              </Link>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.1] tracking-tight">
              <span className="text-white block">
                <WordReveal text={t.hero.headline1} baseDelay={0} />
              </span>
              <span className="block mt-1 pb-1 text-balance bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 bg-clip-text text-transparent">
                {t.hero.headline2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
              <strong className="text-slate-200">ARIA</strong> {t.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/register">
                <Button size="lg">{t.hero.ctaPrimary}</Button>
              </Link>
              <Link href="/aria">
                <Button size="lg" variant="secondary">
                  <Play className="w-4 h-4"/>
                  {t.hero.ctaSecondary}
                </Button>
              </Link>
            </div>

            <p className="text-xs text-slate-400 text-center lg:text-left">
              {t.hero.riskNote}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {[
                { icon: ShieldCheck, text: t.hero.trustNoCard, color: 'text-green-500' },
                { icon: TrendingUp,  text: t.hero.trustCancel, color: 'text-green-500' },
                { icon: Sparkles,    text: t.hero.trustPaper,  color: 'text-amber-400' },
              ].map(({ icon: Icon, text, color }) => (
                <span key={text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-sm text-slate-300 hover:text-[#dbe6fe] transition-colors">
                  <Icon className={`w-3.5 h-3.5 ${color} flex-shrink-0`}/>
                  {text}
                </span>
              ))}
            </div>

            <div className="hidden lg:flex items-center justify-start gap-2 pt-1">
              <span className="flex items-center gap-2 px-3 py-1 rounded-lg border border-white/8 bg-white/3 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"/>
                {t.hero.compatible} <span className="text-[#dbe6fe] font-medium">Bitget</span>
              </span>
            </div>
          </AnimateIn>

          {/* ── Right: Dashboard preview ── */}
          <AnimateIn immediate animation="fade-left" delay={150} className="hidden lg:block">
            <Tilt3D>
              <Link href="/aria#app" className="block overflow-hidden rounded-2xl border border-white/12 shadow-2xl shadow-black/80">
                <Image src={PANEL[lang]} alt={t.hero.shotAlt} priority sizes="(max-width: 1024px) 1px, 760px" className="w-full h-auto" />
              </Link>
            </Tilt3D>
            <p className="mt-4 text-center text-xs text-slate-400">{t.hero.shotNote}</p>
            <Link href="/aria#app" className="mt-2 flex items-center justify-center gap-1.5 text-sm text-slate-400 hover:text-green-400 transition-colors">
              {t.hero.realShots} <span aria-hidden>→</span>
            </Link>
          </AnimateIn>

          {/* Mobile preview (simpler) */}
          <AnimateIn immediate animation="zoom-in" delay={100} className="lg:hidden w-full max-w-sm mx-auto">
            <MobilePreview t={t} />
            <Link href="/aria#app" className="mt-4 flex items-center justify-center gap-1.5 text-sm text-slate-400 hover:text-green-400 transition-colors">
              {t.hero.realShots} <span aria-hidden>→</span>
            </Link>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
