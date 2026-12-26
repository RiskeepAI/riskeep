'use client'

import { useState, useEffect, useRef } from 'react'
import { AlertTriangle, Shield, Apple, AppWindow, Terminal, Check, X, Lock, Info, ChevronRight, Download, Scale } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import PageHeader from '@/components/ui/PageHeader'
import { useT } from '@/lib/i18n/LanguageContext'

/* ─── Types ──────────────────────────────────────────────── */
type MainTab = 'legal' | 'tos' | 'requisitos' | 'instalacion'
type OsTab   = 'mac' | 'win' | 'lin'

/* ═══════════════════════════════════════════════════════════
   PRIMITIVES
   ═══════════════════════════════════════════════════════════ */

function SectionHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-ink">{title}</h2>
      <p className="mt-2 text-base text-ink-2">{sub}</p>
    </div>
  )
}

function Alert({ type, title, children }: {
  type: 'yellow' | 'red' | 'blue' | 'green' | 'purple'
  title: string
  children: React.ReactNode
}) {
  const tone = type === 'red' ? 'text-bad' : 'text-ink-2'
  const icons = {
    yellow: <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />,
    red:    <Shield        className="w-5 h-5 flex-shrink-0 mt-0.5" />,
    blue:   <Info          className="w-5 h-5 flex-shrink-0 mt-0.5" />,
    green:  <Lock          className="w-5 h-5 flex-shrink-0 mt-0.5" />,
    purple: <Scale         className="w-5 h-5 flex-shrink-0 mt-0.5" />,
  }
  return (
    <div className={`panel flex gap-3.5 p-5 my-4 ${tone}`}>
      {icons[type]}
      <div>
        <p className="font-semibold text-sm mb-1 text-ink">{title}</p>
        <div className="text-base">{children}</div>
      </div>
    </div>
  )
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`panel h-full p-5 sm:p-7 ${className}`}>
      {children}
    </div>
  )
}

function DocList({ items }: { items: (string | React.ReactNode)[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 max-w-4xl text-base">
          <ChevronRight className="w-4 h-4 text-ink-2 flex-shrink-0 mt-0.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Numbered obligation list with stronger visual */
function ObligationList({ items }: { items: { title: string; desc: string | React.ReactNode }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i} className="flex gap-3 p-4 panel">
          <span className="w-6 h-6 rounded-full bg-ink/8 border border-line flex items-center justify-center font-mono text-sm text-ink-2 flex-shrink-0 mt-0.5">
            {i + 1}
          </span>
          <div>
            <p className="text-sm font-semibold text-ink mb-1">{item.title}</p>
            <p className="text-base">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Key-value definition row */
function DefRow({ term, def }: { term: string; def: string | React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-6 py-4 border-b border-line last:border-0">
      <dt className="text-sm font-medium text-ink-2 sm:w-40 flex-shrink-0 mb-1 sm:mb-0 mt-0.5">{term}</dt>
      <dd className="text-base flex-1">{def}</dd>
    </div>
  )
}

function Divider() {
  return <div className="h-px my-12 bg-ink/8" />
}

function DocTable({ headers, rows }: {
  headers: string[]
  rows: (string | React.ReactNode)[][]
}) {
  // En el móvil cada fila se apila, con el nombre de la columna encima del dato
  return (
    <table className="block sm:table w-full text-sm border-collapse">
      <thead className="hidden sm:table-header-group">
        <tr>
          {headers.map((h, i) => (
            <th key={i} scope="col" className="text-left text-sm font-medium text-ink-2 py-2.5 px-3 border-b border-line">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {rows.map((row, i) => (
          <tr key={i} className="block sm:table-row py-3 sm:py-0 border-b border-line last:border-0 hover:bg-ink/8 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className="block sm:table-cell py-1 sm:py-3 sm:px-3 text-ink-2 align-top leading-relaxed">
                {j > 0 && <span className="sm:hidden block text-sm text-ink-2">{headers[j]}</span>}
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Tag({ color = 'blue', children }: { color?: 'blue' | 'green' | 'purple' | 'yellow'; children: React.ReactNode }) {
  const s = { blue: '', green: 'tag-ok', purple: '', yellow: '' }
  return <span className={`tag ${s[color]}`}>{children}</span>
}

function ModeCard({ label, name, desc }: {
  label: string; name: string; desc: string
}) {
  return (
    <Card>
      <p className="text-sm font-medium text-ink-2 mb-2">{label}</p>
      <p className="card-title mb-2">{name}</p>
      <p className="text-base">{desc}</p>
    </Card>
  )
}

function Step({ num, title, children, last = false }: {
  num: number; title: string; children: React.ReactNode; last?: boolean
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-ink/8 border-2 border-line flex items-center justify-center font-mono font-bold text-sm text-ink-2 z-10">
          {num}
        </div>
        {!last && <div className="w-px flex-1 mt-1 bg-ink/8 min-h-[28px]" />}
      </div>
      <div className={`pb-8 ${last ? 'pb-2' : ''}`}>
        <p className="font-semibold text-ink text-sm mb-1.5">{title}</p>
        <div className="text-base">{children}</div>
      </div>
    </div>
  )
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-sm bg-ink/8 border border-line rounded px-1.5 py-0.5 text-ink-2">
      {children}
    </code>
  )
}

/** Parses {code} and **strong** markers in translation content strings into React nodes */
function renderContent(content: string): React.ReactNode {
  const parts = content.split(/(\{[^}]+\}|\*\*[^*]+\*\*)/)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('{') && part.endsWith('}')) {
          return <Code key={i}>{part.slice(1, -1)}</Code>
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="text-ink">{part.slice(2, -2)}</strong>
        }
        return part
      })}
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════════════════ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`h-full transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      }`}
    >
      {children}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   TAB 01 — AVISO LEGAL & RIESGO
   ═══════════════════════════════════════════════════════════ */
function TabLegal() {
  const t = useT()
  return (
    <div className="animate-[aparece_.45s_cubic-bezier(.16,1,.3,1)_both]">

      {/* ── RESPONSABILIDAD DIRECTA DEL USUARIO ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.legalRespTitle} sub={t.legal.legalRespSub} />
        </div>
      </Reveal>

      <Reveal delay={130}>
        <div className="panel p-5 sm:p-7 mb-4">
          <p className="text-base">
            <strong className="text-ink text-base block mb-2">
              {t.legal.legalRespIntro}
            </strong>
            {t.legal.legalRespBody}{' '}
            <strong className="text-bad">{t.legal.legalRespHighlight}</strong>{' '}
            {t.legal.legalRespOf}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {t.legal.legalRespItems.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-1.5" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-2 border-t border-line pt-4">
            <strong className="text-ink-2">{t.legal.legalRespFooter}</strong>
          </p>
        </div>
      </Reveal>

      <Divider />

      {/* ── RIESGO FINANCIERO ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.legalRiskTitle} sub={t.legal.legalRiskSub} />
        </div>
      </Reveal>

      <Reveal delay={130}>
        <Alert type="yellow" title={t.legal.legalRiskAlert}>
          {t.legal.legalRiskAlertBody}{' '}
          <strong className="text-ink">{t.legal.legalRiskAlertHighlight}</strong>.{' '}
          {t.legal.legalRiskAlertEnd}
        </Alert>
      </Reveal>
      <Reveal delay={190}>
        <Card>
          <DocList items={t.legal.legalRiskItems} />
        </Card>
      </Reveal>

      <Divider />

      {/* ── LIMITACIÓN DE RESPONSABILIDAD ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.legalDisclaimerTitle} sub={t.legal.legalDisclaimerSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Card>
          <dl>
            {t.legal.legalDisclaimerRows.map((row, i) => (
              <DefRow key={i} term={row.term} def={row.def} />
            ))}
          </dl>
        </Card>
      </Reveal>

      <Divider />

      {/* ── RESTRICCIONES GEOGRÁFICAS ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.legalGeoTitle} sub={t.legal.legalGeoSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Alert type="purple" title={t.legal.legalGeoAlert}>
          {t.legal.legalGeoAlertBody}{' '}
          <strong className="text-ink">{t.legal.legalGeoHighlight}</strong>{' '}
          {t.legal.legalGeoEnd}
        </Alert>
      </Reveal>
      <Reveal delay={190}>
        <Card>
          <DocList items={t.legal.legalGeoItems} />
        </Card>
      </Reveal>

    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   TAB 02 — TÉRMINOS DE SERVICIO
   ═══════════════════════════════════════════════════════════ */
function TabTOS() {
  const t = useT()
  return (
    <div className="animate-[aparece_.45s_cubic-bezier(.16,1,.3,1)_both]">

      {/* ── OBLIGACIONES DEL USUARIO ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.tosObligationsTitle} sub={t.legal.tosObligationsSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <ObligationList items={t.legal.tosObligationsItems} />
      </Reveal>

      <Divider />

      {/* ── SEGURIDAD DE API KEYS ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.tosApiTitle} sub={t.legal.tosApiSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Alert type="red" title={t.legal.tosApiAlert}>
          {t.legal.tosApiAlertBody}
        </Alert>
      </Reveal>
      <Reveal delay={190}>
        <Card>
          <p className="text-sm font-medium text-ink-2 mb-4">{t.legal.tosApiPracticesLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.legal.tosApiPractices.map((item, i) => (
              <div key={i} className={`p-3.5 panel-in text-sm`}>
                <p className="font-semibold text-ink mb-1">{item.icon === '✅' ? <Check className="mr-1.5 inline h-4 w-4 text-ok" aria-hidden /> : <X className="mr-1.5 inline h-4 w-4 text-bad" aria-hidden />}{item.title}</p>
                <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>

      <Divider />

      {/* ── PROPIEDAD INTELECTUAL ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.tosIpTitle} sub={t.legal.tosIpSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Card>
          <dl>
            {t.legal.tosIpRows.map((row, i) => (
              <DefRow key={i} term={row.term} def={row.def} />
            ))}
          </dl>
        </Card>
      </Reveal>

      <Divider />

      {/* ── SUSCRIPCIÓN Y PAGOS ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.tosPayTitle} sub={t.legal.tosPaySub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Alert type="green" title={t.legal.tosPayAlert}>
          {t.legal.tosPayAlertBody}
        </Alert>
      </Reveal>
      <Reveal delay={190}>
        <Card>
          <dl>
            {t.legal.tosPayRows.map((row, i) => (
              <DefRow key={i} term={row.term} def={row.def} />
            ))}
          </dl>
        </Card>
      </Reveal>

      <Divider />

      {/* ── PRIVACIDAD DE DATOS ── */}
      <Reveal delay={70}>
        <div id="privacidad" className="scroll-mt-24">
          <SectionHeader title={t.legal.tosPrivacyTitle} sub={t.legal.tosPrivacySub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Card>
          <DocTable
            headers={t.legal.tosPrivacyHeaders}
            rows={t.legal.tosPrivacyRows.map((row, i) => [
              <strong key={`k${i}`} className="text-ink">
                {row.dataKey}
                {row.dataAnon && <span className="text-ink-2 font-normal"> {row.dataAnon}</span>}
              </strong>,
              renderContent(row.storage),
              <Tag key={`t${i}`} color={row.tagColor}>{row.tag}</Tag>,
            ])}
          />
        </Card>
      </Reveal>

      <Divider />

      {/* ── JURISDICCIÓN ── */}
      <Reveal delay={70}>
        <div>
          <SectionHeader title={t.legal.tosJurTitle} sub={t.legal.tosJurSub} />
        </div>
      </Reveal>
      <Reveal delay={130}>
        <Card>
          <dl>
            {t.legal.tosJurRows.map((row, i) => (
              <DefRow key={i} term={row.term} def={row.def} />
            ))}
          </dl>
        </Card>
      </Reveal>

    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   TAB 03 — REQUISITOS & FUNCIONALIDAD
   ═══════════════════════════════════════════════════════════ */
function TabRequisitos() {
  const t = useT()
  return (
    <div className="animate-[aparece_.45s_cubic-bezier(.16,1,.3,1)_both]">

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.reqHwTitle} sub={t.legal.reqHwSub} /></div></Reveal>
        <Reveal delay={130}>
          <Card>
            <DocTable
              headers={t.legal.reqHwHeaders}
              rows={[
                [<strong key="1" className="text-ink">CPU</strong>, t.legal.reqHwRows[0].rec, t.legal.reqHwRows[0].note],
                [<strong key="2" className="text-ink">RAM</strong>, t.legal.reqHwRows[1].rec, <span key="n">{t.legal.reqHwRows[1].note.split(' · ')[0]}<br /><span className="text-ink-2 text-sm">{t.legal.reqHwRows[1].note.split(' · ').slice(1).join(' · ')}</span></span>],
                [<strong key="3" className="text-ink">{t.legal.reqHwRows[2].comp}</strong>, t.legal.reqHwRows[2].rec, t.legal.reqHwRows[2].note],
                [<strong key="4" className="text-ink">{t.legal.reqHwRows[3].comp}</strong>, t.legal.reqHwRows[3].rec, t.legal.reqHwRows[3].note],
                [<strong key="5" className="text-ink">{t.legal.reqHwRows[4].comp}</strong>, t.legal.reqHwRows[4].rec, t.legal.reqHwRows[4].note],
              ]}
            />
          </Card>
        </Reveal>
        <Reveal delay={190}>
          <Alert type="blue" title={t.legal.reqHwAlert}>
            {t.legal.reqHwAlertBody}
          </Alert>
        </Reveal>
      </div>

      <Divider />

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.reqLlmTitle} sub={t.legal.reqLlmSub} /></div></Reveal>
        <Reveal delay={130}>
          <Card>
            <DocTable
              headers={t.legal.reqLlmHeaders}
              rows={[
                [<strong key="1" className="text-ink font-mono text-sm">qwen2.5:14b</strong>, t.legal.reqLlmRows[0].ram, t.legal.reqLlmRows[0].fn, <Tag key="t1" color="purple">{t.legal.reqLlmAuto}</Tag>],
                [<strong key="2" className="text-ink font-mono text-sm">phi4-mini</strong>, t.legal.reqLlmRows[1].ram, t.legal.reqLlmRows[1].fn, <Tag key="t2" color="purple">{t.legal.reqLlmAuto}</Tag>],
                [<strong key="3" className="text-ink font-mono text-sm">nomic-embed-text</strong>, t.legal.reqLlmRows[2].ram, t.legal.reqLlmRows[2].fn, <Tag key="t3" color="purple">{t.legal.reqLlmAuto}</Tag>],
              ]}
            />
          </Card>
        </Reveal>
        <Reveal delay={190}>
          <Alert type="green" title={t.legal.reqLlmAlert}>
            {t.legal.reqLlmAlertBody}
          </Alert>
        </Reveal>
      </div>

      <Divider />

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.reqLoraTitle} sub={t.legal.reqLoraSub} /></div></Reveal>
        <Reveal delay={130}>
          <Card>
            <DocTable
              headers={t.legal.reqLoraHeaders}
              rows={[
                ...t.legal.reqLoraRows.map((row, i) => [
                  <strong key={`n${i}`} className="text-ink text-sm">{row.lora}</strong>,
                  <span key={`tf${i}`} className="font-mono text-sm">{row.size}</span>,
                  row.spec,
                  <Tag key={`t${i}`} color={row.ai ? 'purple' : 'green'}>{row.ai ? t.legal.reqLoraCustom : t.legal.reqLoraAuto}</Tag>,
                ]),
              ]}
            />
          </Card>
        </Reveal>
      </div>

      <Divider />

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.reqModesTitle} sub={t.legal.reqModesSub} /></div></Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {t.legal.reqModes.map((m, i) => (
            <Reveal key={m.name} delay={70 + i * 70}>
              <ModeCard
                label={m.label}
                name={m.name}
                desc={m.desc}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <Divider />

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.reqRiskTitle} sub={t.legal.reqRiskSub} /></div></Reveal>
        <Reveal delay={130}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {t.legal.reqRiskItems.map((item) => (
              <div key={item} className="flex items-center gap-2.5 px-4 py-3 panel">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                <span className="text-sm text-ink-2">{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   TAB 04 — INSTALACIÓN
   ═══════════════════════════════════════════════════════════ */
function TabInstalacion() {
  const t = useT()
  const [os, setOs] = useState<OsTab>('mac')

  const osTabs: { id: OsTab; icon: React.ReactNode; label: string }[] = [
    { id: 'mac', icon: <Apple     className="w-4 h-4" />, label: t.legal.instMac },
    { id: 'win', icon: <AppWindow className="w-4 h-4" />, label: t.legal.instWin },
    { id: 'lin', icon: <Terminal  className="w-4 h-4" />, label: t.legal.instLin },
  ]

  const stepsData: Record<OsTab, { title: string; content: React.ReactNode }[]> = {
    mac: t.legal.instStepsMac.map(s => ({ title: s.title, content: renderContent(s.content) })),
    win: t.legal.instStepsWin.map(s => ({ title: s.title, content: renderContent(s.content) })),
    lin: t.legal.instStepsLin.map(s => ({ title: s.title, content: renderContent(s.content) })),
  }

  return (
    <div className="animate-[aparece_.45s_cubic-bezier(.16,1,.3,1)_both]">
      <Reveal delay={70}><div><SectionHeader title={t.legal.instTitle} sub={t.legal.instSub} /></div></Reveal>

      <Reveal delay={130}>
        <div className="flex gap-2.5 flex-wrap mb-6">
          {osTabs.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={os === tab.id} onClick={() => setOs(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${
                os === tab.id
                  ? 'bg-amber border-transparent text-dark'
                  : 'border-line text-ink-2 hover:text-ink'
              }`}>{tab.icon}{tab.label}</button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={190}>
        <Card>
          <div className="mb-6">
            {os === 'mac' && <span className="inline-flex items-center gap-1.5 text-sm font-mono px-3 py-1 rounded-lg bg-ink/8 border border-line text-ink-2"><Apple className="w-3.5 h-3.5" /> {t.legal.instMacBadge}</span>}
            {os === 'win' && <span className="inline-flex items-center gap-1.5 text-sm font-mono px-3 py-1 rounded-lg bg-ink/8 border border-line text-ink-2"><AppWindow className="w-3.5 h-3.5" /> {t.legal.instWinBadge}</span>}
            {os === 'lin' && <span className="inline-flex items-center gap-1.5 text-sm font-mono px-3 py-1 rounded-lg bg-amber-500/9 border border-amber-500/22 text-ink"><Terminal className="w-3.5 h-3.5" /> {t.legal.instLinBadge}</span>}
          </div>
          <div key={os} className="animate-[aparece_.38s_cubic-bezier(.16,1,.3,1)_both]">
            {stepsData[os].map((step, i) => (
              <Step key={i} num={i + 1} title={step.title} last={i === stepsData[os].length - 1}>{step.content}</Step>
            ))}
          </div>
        </Card>
      </Reveal>

      {process.env.NEXT_PUBLIC_ARIA_GUIDE_URL && (
        <Reveal delay={240}>
          <a
            href={process.env.NEXT_PUBLIC_ARIA_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-5 py-3.5 panel hover:border-line transition-colors group"
          >
            <Download className="w-4 h-4 text-ink-2 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-ink group-hover:text-ink-2 transition-colors font-medium">{t.legal.instGuide}</p>
              <p className="text-sm text-ink-2">{t.legal.instGuideDesc}</p>
            </div>
            <span className="text-sm font-mono px-2 py-0.5 rounded border border-line text-ink-2">PDF</span>
          </a>
        </Reveal>
      )}

      <Divider />

      <div>
        <Reveal delay={70}><div><SectionHeader title={t.legal.instSupportTitle} sub={t.legal.instSupportSub} /></div></Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {t.legal.instSupportItems.map((s, i) => (
            <Reveal key={s.title} delay={70 + i * 70}>
              <Card>
                <p className="font-semibold text-ink text-sm mb-2">{s.title}</p>
                <p className="text-base">{s.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════ */
export default function LegalPage() {
  const t = useT()
  const [tab, setTab] = useState<MainTab>('legal')

  // /legal#privacidad (enlace del aviso de cookies) abre la tabla de privacidad
  useEffect(() => {
    const go = () => {
      if (location.hash !== '#privacidad') return
      setTab('tos')
      setTimeout(() => document.getElementById('privacidad')?.scrollIntoView(), 80)
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])

  const tabs: { id: MainTab; emoji: string; label: string; num: string }[] = [
    { id: 'legal',       emoji: '⚠️', label: t.legal.tab1, num: '01' },
    { id: 'tos',         emoji: '📋', label: t.legal.tab2, num: '02' },
    { id: 'requisitos',  emoji: '💻', label: t.legal.tab3, num: '03' },
    { id: 'instalacion', emoji: '🛠️', label: t.legal.tab4, num: '04' },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <PageHeader title={t.legal.heroTitle} sub={t.legal.heroDesc}>
          <p className="text-base text-ink">{t.legal.docBadge}, v{process.env.NEXT_PUBLIC_ARIA_VERSION ?? '9.4.2'}</p>
        </PageHeader>
        <div className="mx-auto max-w-[920px] px-6 pb-20">

        {/* 4 TABS */}
        <nav className="mt-10 mb-14 flex flex-wrap justify-center gap-2.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 ${
                tab === t.id
                  ? 'bg-amber border-transparent text-dark'
                  : 'border-line text-ink-2 hover:text-ink'
              }`}
            >
              <span>{t.label}</span>
            </button>
          ))}
        </nav>

        <div>
        {tab === 'legal'       && <TabLegal />}
        {tab === 'tos'         && <TabTOS />}
        {tab === 'requisitos'  && <TabRequisitos />}
        {tab === 'instalacion' && <TabInstalacion />}
        </div>
      </div></main>

      {/* ── FOOTER ── */}
      <Footer />

    </div>
  )
}
