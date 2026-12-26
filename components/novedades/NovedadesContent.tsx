'use client'

import Link from 'next/link'
import { ArrowRight, Compass, RefreshCw } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import { useLang } from '@/lib/i18n/LanguageContext'
import { novedades, type ChangeKind } from '@/lib/i18n/novedades'

const KIND_STYLE: Record<ChangeKind, string> = {
  new: 'tag-ok', improved: '', fixed: '', security: 'tag-bad', research: '',
}

export default function NovedadesContent() {
  const { lang } = useLang()
  const n = novedades[lang]
  const locale = lang === 'es' ? 'es-ES' : 'en-GB'
  const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <main id="contenido" tabIndex={-1} className="outline-none relative">
      <PageHeader title={n.title} sub={n.subtitle}>
        <p className="text-base text-ink">{n.updateNote}</p>
      </PageHeader>

      <div className="mx-auto max-w-[920px] px-6 pb-20 pt-14 sm:pt-20">
        <ol className="plantas">
          {n.releases.map((r, ri) => (
            <li key={r.version} id={`v${r.version}`} className="scroll-mt-24 pb-14 sm:pb-20">
              <AnimateIn immediate={ri === 0}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink">ARIA {r.version}</h2>
                  {ri === 0 && (
                    <span className="tag tag-ok">{n.latest}</span>
                  )}
                  <time dateTime={r.date} className="text-base">{fmtDate(r.date)}</time>
                </div>
                <p className="font-heading text-lg text-ink mt-2">{r.title}</p>
                <p className="text-base mt-1.5">{r.summary}</p>

                <div className="mt-6 space-y-6">
                  {r.groups.map(g => (
                    <div key={g.name}>
                      <h3 className="card-title mb-3">{g.name}</h3>
                      <ul className="space-y-2.5">
                        {g.items.map(([kind, text]) => (
                          <li key={text} className="flex flex-col gap-x-3 gap-y-1.5 text-base sm:flex-row">
                            <span className={`tag flex-shrink-0 w-24 justify-center self-start ${KIND_STYLE[kind]}`}>
                              {n.kinds[kind]}
                            </span>
                            <span>{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </AnimateIn>
            </li>
          ))}
        </ol>

        {/* Lo próximo */}
        <AnimateIn className="panel mt-12 p-5 sm:p-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink">{n.roadmapTitle}</h2>
          <p className="text-base mt-1">{n.roadmapSub}</p>
          <ul className="lista-luz mt-5 space-y-3">
            {n.roadmap.map(t => (
              <li key={t} className="flex gap-3 text-base">
                <Compass className="w-4 h-4 text-ink-2 flex-shrink-0 mt-0.5" />{t}
              </li>
            ))}
          </ul>
        </AnimateIn>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/aria"><Button size="lg" variant="secondary">{n.ctaAria}</Button></Link>
          <Link href="/register"><Button size="lg">{n.ctaDemo}</Button></Link>
        </div>
      </div>
    </main>
  )
}
