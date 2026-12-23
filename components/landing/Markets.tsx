'use client'

import Link from 'next/link'
import { ArrowRight, Bitcoin, Building2, Gem, Fuel, LineChart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionChip from '@/components/ui/SectionChip'
import { useT } from '@/lib/i18n/LanguageContext'

// Un icono por clase de t.markets.items (mismo orden)
const ICONS: LucideIcon[] = [Bitcoin, Gem, Fuel, LineChart, Building2]

/* Qué se puede operar en Bitget con ARIA, y en qué estado está cada clase */
export default function Markets() {
  const m = useT().markets

  return (
    <section id="markets" className="py-10 sm:py-16 px-6 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <AnimateIn className="text-center mb-10 space-y-3">
          <SectionChip color="green">{m.chip}</SectionChip>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white text-balance">{m.title}</h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg">{m.subtitle}</p>
        </AnimateIn>

        <AnimateIn delay={60}>
          <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {m.items.map((it, i) => {
              const Icon = ICONS[i]
              return (
                <li key={it.name}
                  className={`flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                    <Icon className="w-6 h-6 text-green-400 flex-shrink-0" aria-hidden />
                    <h3 className="font-heading text-lg font-bold text-white">{it.name}</h3>
                    <span className={`ml-auto lg:ml-0 rounded-md border px-2 py-0.5 text-xs font-medium ${it.validated
                      ? 'border-green-500/30 bg-green-500/10 text-green-300'
                      : 'border-white/12 bg-white/5 text-slate-300'}`}>{it.state}</span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-slate-200">{it.examples}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{it.desc}</p>
                </li>
              )
            })}
          </ul>
        </AnimateIn>

        <AnimateIn delay={100} className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-400">{m.note}</p>
          <Link href="/aria#mercados" className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400 hover:text-green-300 transition-colors">
            {m.more} <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </AnimateIn>
      </div>
    </section>
  )
}
