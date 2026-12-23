'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionChip from '@/components/ui/SectionChip'
import { useT } from '@/lib/i18n/LanguageContext'

export default function FAQ() {
  const t = useT()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-10 sm:py-14 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative">
        <AnimateIn className="text-center mb-10 space-y-3">
          <SectionChip color="cyan">{t.faq.chip}</SectionChip>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white">{t.faq.title}</h2>
        </AnimateIn>

        <div className="space-y-3">
          {t.faq.items.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/8 bg-white/3 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/3 transition-colors"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-white font-medium">{faq.q}</span>
                <ChevronDown aria-hidden
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              {/* La respuesta está siempre en la página (buscadores); cerrada, oculta */}
                <div id={`faq-${i}`} hidden={open !== i} className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/8 pt-4">
                  {faq.a}
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
