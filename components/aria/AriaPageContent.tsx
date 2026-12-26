'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image, { type StaticImageData } from 'next/image'
import { CheckCircle2, FlaskConical, Ban, ArrowRight, FileText, Sparkles, Maximize2, X, AlertTriangle, Scale } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionHeading from '@/components/ui/SectionHeading'
import PageHeader from '@/components/ui/PageHeader'
import NumberedPanels from '@/components/ui/NumberedPanels'
import Button from '@/components/ui/Button'
import { useLang } from '@/lib/i18n/LanguageContext'
import { ariaPage } from '@/lib/i18n/ariaPage'
import { BACKTEST } from '@/lib/data/backtest'
import { StickyToc, ExampleTrade, RiskCalc } from '@/components/aria/AriaVisuals'

import panelEs from '@/public/images/aria/panel-sencillo-es.webp'
import panelEn from '@/public/images/aria/panel-sencillo-en.webp'
import mercadosEs from '@/public/images/aria/mercados-sencillo-es.webp'
import mercadosEn from '@/public/images/aria/mercados-sencillo-en.webp'
import clasesEs from '@/public/images/aria/mercados-clases-es.webp'
import clasesEn from '@/public/images/aria/mercados-clases-en.webp'
import sombraEs from '@/public/images/aria/sombra-es.webp'
import sombraEn from '@/public/images/aria/sombra-en.webp'
import centroEs from '@/public/images/aria/centro-mercados-es.webp'
import centroEn from '@/public/images/aria/centro-mercados-en.webp'
import iaEs from '@/public/images/aria/centro-ia-es.webp'
import iaEn from '@/public/images/aria/centro-ia-en.webp'
import exploradorEs from '@/public/images/aria/explorador-es.webp'
import exploradorEn from '@/public/images/aria/explorador-en.webp'
import diagEs from '@/public/images/aria/diagnostico-es.webp'
import diagEn from '@/public/images/aria/diagnostico-en.webp'
import caminoEs from '@/public/images/aria/recorte-camino-es.webp'
import caminoEn from '@/public/images/aria/recorte-camino-en.webp'
import rIaEs from '@/public/images/aria/recorte-ia-es.webp'
import rIaEn from '@/public/images/aria/recorte-ia-en.webp'
import rSombraEs from '@/public/images/aria/recorte-sombra-es.webp'
import rSombraEn from '@/public/images/aria/recorte-sombra-en.webp'
import rExplEs from '@/public/images/aria/recorte-explorador-es.webp'
import rExplEn from '@/public/images/aria/recorte-explorador-en.webp'

/* Capturas reales de ARIA (2880×1720), una por idioma: Panel y Mercados, 9.4.2
   en modo Sencillo; el resto, 9.0 en modo Avanzado */
const SHOTS: Record<'es' | 'en', Record<string, StaticImageData>> = {
  es: { panel: panelEs, mercados: mercadosEs, 'mercados-clases': clasesEs, sombra: sombraEs,
        'centro-mercados': centroEs, 'centro-ia': iaEs, explorador: exploradorEs, diagnostico: diagEs },
  en: { panel: panelEn, mercados: mercadosEn, 'mercados-clases': clasesEn, sombra: sombraEn,
        'centro-mercados': centroEn, 'centro-ia': iaEn, explorador: exploradorEn, diagnostico: diagEn },
}
/* Recortes ampliados de la zona que explica cada sección (las capturas
   completas solo salen en el recorrido por la app) */
const CROPS: Record<'es' | 'en', Record<'camino' | 'ia' | 'sombra' | 'explorador', StaticImageData>> = {
  es: { camino: caminoEs, ia: rIaEs, sombra: rSombraEs, explorador: rExplEs },
  en: { camino: caminoEn, ia: rIaEn, sombra: rSombraEn, explorador: rExplEn },
}


/* ── Captura con marco de ventana; al pulsar se amplía ───────────────────── */
function Shot({ src, alt, caption, onOpen, priority = false, label, frame = true }: {
  src: StaticImageData; alt: string; caption?: string; onOpen: (s: StaticImageData, alt: string) => void
  priority?: boolean; label: string; frame?: boolean
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onOpen(src, alt)}
        className="pantalla relative block w-full overflow-hidden rounded-xl border border-line bg-[#050a17] shadow-[0_24px_60px_-20px_rgba(11,31,69,0.55)] cursor-zoom-in text-left"
        aria-label={`${label}: ${alt}`}
      >
        {frame && (
          <div className="flex items-center gap-1.5 px-3 h-7 border-b border-line bg-ink/8">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
            <span className="ml-3 text-sm text-ink-2 truncate">ARIA</span>
          </div>
        )}
        <Image
          src={src}
          alt={alt}
          placeholder="blur"
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 1100px"
          className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.01]"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/80 text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-3 h-3" /> {label}
        </span>
      </button>
      {caption && <figcaption className="mt-4 text-center text-[15px]">{caption}</figcaption>}
    </figure>
  )
}

function Lightbox({ shot, onClose, closeLabel }: {
  shot: { src: StaticImageData; alt: string } | null; onClose: () => void; closeLabel: string
}) {
  useEffect(() => {
    if (!shot) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [shot, onClose])

  if (!shot) return null
  return (
    <div role="dialog" aria-modal="true" aria-label={shot.alt}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-3 sm:p-8 cursor-zoom-out"
      onClick={onClose}>
      <button type="button" onClick={onClose} aria-label={closeLabel}
        className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer">
        <X className="w-5 h-5" />
      </button>
      <Image src={shot.src} alt={shot.alt} sizes="100vw" quality={90}
        className="max-h-full w-auto max-w-full h-auto rounded-lg border border-white/10 object-contain" />
    </div>
  )
}

export default function AriaPageContent() {
  const { lang } = useLang()
  const p = ariaPage[lang]
  const shots = SHOTS[lang]
  const crops = CROPS[lang]
  const locale = lang === 'es' ? 'es-ES' : 'en-GB'
  const num = (v: number, d = 2) => v.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d })
  const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString(locale, { month: 'short', year: 'numeric' })
  const eur = (v: number) => v.toLocaleString(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 })
  const [zoom, setZoom] = useState<{ src: StaticImageData; alt: string } | null>(null)
  const open = (src: StaticImageData, alt: string) => setZoom({ src, alt })
  const closeZoom = useCallback(() => setZoom(null), [])
  const [tab, setTab] = useState(0)
  const cur = p.shots[tab]

  const trendStats = [
    { v: `+${num(BACKTEST.expectancyR)}R`, l: p.trendStats.exp, c: 'text-ok' },
    { v: num(BACKTEST.profitFactor), l: p.trendStats.pf, c: 'text-ink' },
    { v: BACKTEST.trades.toLocaleString(locale, { useGrouping: 'always' } as Intl.NumberFormatOptions), l: p.trendStats.trades, c: 'text-ink' },
    { v: `${num(BACKTEST.winRate, 0)} %`, l: p.trendStats.win, c: 'text-ink' },
    { v: `−${num(BACKTEST.maxDrawdownR, 1)}R`, l: p.trendStats.dd, c: 'text-bad' },
    { v: String(BACKTEST.maxConsecLosses), l: p.trendStats.streak, c: 'text-bad' },
  ]
  const fillDD = (s: string) => s.replace('{dd}', num(BACKTEST.maxDrawdownR, 1)).replace('{streak}', String(BACKTEST.maxConsecLosses))

  return (
    <main id="contenido" tabIndex={-1} className="outline-none relative">
      <PageHeader title={`${p.title} ${p.titleAccent}`} sub={p.subtitle}>
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Link href="/register"><Button size="lg" className="w-full sm:w-auto">{p.ctaPrimary}</Button></Link>
          <Link href="/novedades"><Button size="lg" variant="secondary" className="w-full sm:w-auto">{p.ctaNews}</Button></Link>
        </div>
      </PageHeader>

      <StickyToc items={p.toc} label={p.tocLabel} />

      <section className="pt-14">
        <div className="wrap">
          <Shot src={shots.panel} alt={p.shots[0].t} onOpen={open} priority label={p.open} />
          <p className="mt-4 text-[15px] text-center mx-auto max-w-3xl">{p.heroCaption} {p.demoNote}</p>
        </div>
      </section>

      {/* ── Ciclo ────────────────────────────────────────────────────────── */}
      <section id="ciclo" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="ciclo-title" title={p.cycleTitle} sub={p.cycleSub} />
          <NumberedPanels items={p.cycle} />
        </div>
      </section>

      {/* ── Estrategias ──────────────────────────────────────────────────── */}
      <section id="estrategias" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="estrategias-title" title={p.stratTitle} sub={p.stratSub} />
          <AnimateIn className="mb-6">
            <div className="flex flex-col sm:flex-row gap-4 panel p-5 sm:p-6">
              <span className="h-fit w-fit pt-0.5">
                <Scale className="w-5 h-5 text-ink-2" />
              </span>
              <div>
                <h3 className="card-title">{p.rTitle}</h3>
                <p className="text-base text-ink-2  mt-1">{p.rBody}</p>
                <p className="text-base text-ink-2  mt-2">
                  {p.rExample.replace('{r}', eur(3)).replace('{exp}', num(BACKTEST.expectancyR)).replace('{avg}', eur(3 * BACKTEST.expectancyR))}
                </p>
              </div>
            </div>
          </AnimateIn>
          <div className="grid lg:grid-cols-5 gap-5">
            <AnimateIn className="lg:col-span-3">
              <div className="h-full panel p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="font-heading text-2xl font-bold text-ink">{p.trendName}</h3>
                  <span className="tag tag-ok">
                    <CheckCircle2 className="w-3 h-3" />{p.trendTag}
                  </span>
                </div>
                <p className="text-base text-ink-2 ">{p.trendDesc}</p>
                <div className="grid grid-cols-3 gap-3 mt-6">
                  {trendStats.map(s => (
                    <div key={s.l} className="panel-in p-3">
                      <p className={`text-lg sm:text-xl font-semibold ${s.c}`}>{s.v}</p>
                      <p className="text-sm text-ink-2 mt-0.5">{s.l}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-ink-2">
                  {p.trendStats.split.replace('{train}', `+${num(BACKTEST.trainR)}R`).replace('{test}', `+${num(BACKTEST.testR)}R`)}
                </p>
                <p className="mt-2 text-base text-ink-2 ">
                  {p.trendNote.replace('{from}', fmtDate(BACKTEST.from)).replace('{to}', fmtDate(BACKTEST.to)).replace('{symbols}', String(BACKTEST.symbols))}
                </p>
              </div>
            </AnimateIn>
            <div className="lg:col-span-2 flex flex-col gap-4">
              {p.expModes.map((m, i) => (
                <AnimateIn key={m.n} delay={60 + i * 60}>
                  <div className="panel p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="card-title">{m.n}</h3>
                      <span className="tag">{p.expTag}</span>
                    </div>
                    <p className="text-base text-ink-2  mt-2">{m.d}</p>
                    <p className="text-sm text-ink-2 mt-2">Backtest: {m.b}</p>
                  </div>
                </AnimateIn>
              ))}
              <p className="flex gap-2 text-base text-ink-2 ">
                <FlaskConical className="w-4 h-4 flex-shrink-0 text-ink-2" />{p.expNote}
              </p>
            </div>
          </div>

          <AnimateIn className="mt-16">
            <h3 className="text-center text-2xl font-bold tracking-tight">{p.exTitle}</h3>
            <p className="mb-8 mt-2 text-center text-base">{p.exSub}</p>
            <ExampleTrade labels={p.exLabels} steps={p.exSteps} locale={locale} />
            <p className="mx-auto mt-8 flex max-w-3xl gap-3 text-base">
              <AlertTriangle className="w-4 h-4 text-ink-2 flex-shrink-0 mt-0.5" />
              {p.exNote.replace('{win}', num(BACKTEST.winRate, 0))}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* ── Mercados ─────────────────────────────────────────────────────── */}
      <section id="mercados" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="mercados-title" title={p.mkTitle} sub={p.mkSub} />

          <AnimateIn>
            <div className="overflow-x-auto panel">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="text-left text-sm font-medium text-ink-2 border-b border-line">
                    {p.mkCols.map(c => <th key={c} className="px-5 py-3 font-medium">{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {p.mkRows.map(([cls, status, measured, rec], i) => (
                    <tr key={cls} className="border-b border-line last:border-0 align-top">
                      <td className="px-5 py-3.5 text-ink font-medium whitespace-nowrap">{cls}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className={`tag ${i === 0 ? 'tag-ok' : ''}`}>{status}</span>
                      </td>
                      <td className="px-5 py-3.5 text-ink-2 leading-relaxed">{measured}</td>
                      <td className="px-5 py-3.5 text-ink-2 whitespace-nowrap">{rec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-2">{p.mkTableNote}</p>
          </AnimateIn>

          <AnimateIn className="grid lg:grid-cols-2 gap-8 mt-12 items-start">
            <>
              <ul className="lista-luz space-y-3">
                {p.mkPoints.map(t => (
                  <li key={t} className="flex gap-3 text-base text-ink-2 ">
                    <CheckCircle2 className="w-4 h-4 text-ink-2 flex-shrink-0 mt-0.5" />{t}
                  </li>
                ))}
              </ul>
              <div className="panel p-5 sm:p-6">
                <h3 className="card-title">{p.gradTitle}</h3>
                <p className="text-sm text-ink-2 mt-1.5">{p.gradSub}</p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-4">
                  {p.gradCriteria.map(([v, l]) => (
                    <div key={l} className="panel-in p-3 text-center">
                      <p className="text-sm sm:text-[15px] font-semibold text-ok whitespace-nowrap">{v}</p>
                      <p className="text-sm text-ink-2 mt-0.5 leading-tight">{l}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-ink-2 mt-4 leading-relaxed">{p.gradNote}</p>
              </div>
            </>
          </AnimateIn>
          <AnimateIn className="mt-10 space-y-10">
            <Shot src={crops.camino} alt={p.gradTitle} caption={p.caminoCaption} onOpen={open} label={p.open} frame={false} />
            <Shot src={crops.explorador} alt={p.shots[6].t} caption={p.explShotCaption} onOpen={open} label={p.open} frame={false} />
          </AnimateIn>
        </div>
      </section>

      {/* ── Riesgo ───────────────────────────────────────────────────────── */}
      <section id="riesgo" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="riesgo-title" title={p.riskTitle} sub={p.riskSub} />
          <NumberedPanels items={p.riskLayers} cols={4} />
          <AnimateIn className="mt-8">
            <RiskCalc locale={locale} expR={BACKTEST.expectancyR} ddR={BACKTEST.maxDrawdownR} streak={BACKTEST.maxConsecLosses}
              t={{ title: p.calcTitle, sub: p.calcSub, capital: p.calcCapital, risk: p.calcRisk, oneR: p.calcOneR,
                   avg: p.calcAvg, streak: p.calcStreak, dd: p.calcDD, note: p.calcNote, windows: p.calcWindows }} />
          </AnimateIn>
          <AnimateIn>
            <p className="mx-auto mt-8 flex max-w-3xl gap-3 text-base">
              <AlertTriangle className="w-5 h-5 text-bad flex-shrink-0" />{fillDD(p.riskHonest)}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* ── IA ───────────────────────────────────────────────────────────── */}
      <section id="ia" className="band bg-sky scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="ia-title" title={p.aiTitle} sub={p.aiSub} />
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <AnimateIn className="lg:col-span-2">
              <div className="divide-y divide-line border-y border-line">
                {p.aiTasks.map(task => (
                  <div key={task.t} className="py-4">
                    <h3 className="card-title">
                      {task.t}
                    </h3>
                    <p className="text-base text-ink-2  mt-1.5">{task.d}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-base text-ink-2 ">{p.aiProviders}</p>
              <ul className="lista-luz mt-4 space-y-2.5">
                {p.aiPoints.map(t => (
                  <li key={t} className="flex gap-3 text-base text-ink-2 ">
                    <CheckCircle2 className="w-4 h-4 text-ink-2 flex-shrink-0 mt-0.5" />{t}
                  </li>
                ))}
              </ul>
            </AnimateIn>
            <AnimateIn delay={80} className="lg:col-span-3">
              <Shot src={crops.ia} alt={p.shots[5].t} caption={p.aiShotCaption} onOpen={open} label={p.open} frame={false} />
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Sombra ───────────────────────────────────────────────────────── */}
      <section id="sombra" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="sombra-title" title={p.shadowTitle} sub={p.shadowSub} />
          <ul className="lista-luz mx-auto max-w-3xl divide-y divide-line border-y border-line">
            {p.shadowPoints.map(t => (
              <li key={t} className="flex gap-3 py-4 text-ink">
                <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0" />{t}
              </li>
            ))}
          </ul>
          <AnimateIn className="mt-12">
            <Shot src={crops.sombra} alt={p.shots[3].t} caption={p.sombraCaption} onOpen={open} label={p.open} frame={false} />
          </AnimateIn>
        </div>
      </section>

      {/* ── Recorrido por la app ─────────────────────────────────────────── */}
      <section id="app" className="band scroll-mt-14">
        <div className="wrap">
          <SectionHeading id="app-title" title={p.appTitle} sub={p.appSub} />
          <div role="tablist" aria-label={p.appTitle} className="flex gap-2 overflow-x-auto pb-2 lg:justify-center">
            {p.shots.map((s, i) => (
              <button key={s.k} role="tab" type="button" aria-selected={i === tab} onClick={() => setTab(i)}
                className={`flex-shrink-0 min-h-11 px-4 rounded-lg text-base border transition-colors cursor-pointer ${
                  i === tab ? 'border-transparent bg-amber border-transparent text-dark font-medium' : 'border-line text-ink-2 hover:text-ink'}`}>
                {s.t}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <div role="tabpanel" className="pantalla-cambio">
              <Shot key={`${lang}-${cur.k}`} src={shots[cur.k]} alt={cur.t} onOpen={open} label={p.open} />
            </div>
            <div className="mx-auto mt-6 max-w-2xl space-y-2 text-center">
              <h3 className="font-heading text-ink text-xl font-semibold">{cur.t}</h3>
              <p className="text-base text-ink-2 ">{cur.d}</p>
              <p className="text-sm text-ink-2 pt-2">{p.demoNote}</p>
            </div>
          </div>

          <h3 className="mb-6 mt-16 text-center text-2xl font-bold tracking-tight">{p.toolsTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 text-center">
            {p.tools.map(([t, d]) => (
              <div key={t} >
                <p className="card-title">{t}</p>
                <p className="mt-1 text-base first-letter:uppercase">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lo que no hace ───────────────────────────────────────────────── */}
      <section id="no-hace" className="band bg-sky scroll-mt-14">
        <div className="wrap">
          <SectionHeading title={p.notTitle} />
          <ul className="lista-luz mx-auto max-w-3xl divide-y divide-line border-y border-line">
            {p.nots.map(t => (
              <li key={t} className="flex gap-3 py-4 text-ink">
                <Ban className="mt-1 h-4 w-4 flex-shrink-0 text-bad" />{t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="band">
        <AnimateIn className="mx-auto max-w-[1072px] luz px-6 py-14 text-center space-y-4">
          <h2 className="section-title">{p.ctaTitle}</h2>
          <p className="mx-auto max-w-xl">{p.ctaSub}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link href="/register"><Button size="lg">{p.ctaPrimary}</Button></Link>
            {process.env.NEXT_PUBLIC_ARIA_GUIDE_URL ? (
              <a href={process.env.NEXT_PUBLIC_ARIA_GUIDE_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary">{p.ctaGuide}</Button>
              </a>
            ) : (
              <Link href="/novedades">
                <Button size="lg" variant="secondary">{p.ctaNews}</Button>
              </Link>
            )}
          </div>
          <p className="text-[15px] mx-auto max-w-3xl pt-4 leading-relaxed">{p.disclaimer}</p>
        </AnimateIn>
      </section>

      <Lightbox shot={zoom} onClose={closeZoom} closeLabel={lang === 'es' ? 'Cerrar' : 'Close'} />
    </main>
  )
}
