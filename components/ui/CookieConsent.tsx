'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { useT } from '@/lib/i18n/LanguageContext'

const KEY = 'rk-cookies'
const OPEN_EVENT = 'rk-cookies-open'
const MAX_AGE = 365 * 24 * 60 * 60 * 1000 // se vuelve a preguntar al año

type Choice = 'yes' | 'no'

function readChoice(): Choice | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if ((c?.v === 'yes' || c?.v === 'no') && Date.now() - c.at < MAX_AGE) return c.v
  } catch { /* sin almacenamiento o dato roto: se pregunta */ }
  return null
}

/** Borra las cookies de Google Analytics de este sitio */
function clearAnalyticsCookies() {
  const host = location.hostname.split('.')
  const domains = ['', ...host.map((_, i) => `; domain=.${host.slice(i).join('.')}`)]
  document.cookie.split(';').map(c => c.split('=')[0].trim())
    .filter(n => /^_(ga|gid|gat|gcl)/.test(n))
    .forEach(n => domains.forEach(d => { document.cookie = `${n}=; path=/; max-age=0${d}` }))
}

/** Botón para volver a abrir el aviso (pie de página) */
export function CookieSettingsButton({ className = '' }: { className?: string }) {
  const t = useT()
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={`cursor-pointer text-left ${className}`}>
      {t.cookies.settings}
    </button>
  )
}

/* Google Tag Manager solo se carga si la persona lo acepta. Hasta entonces no
   sale ninguna petición a Google. Rechazar cuesta lo mismo que aceptar. */
export default function CookieConsent() {
  const t = useT()
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLElement>(null)

  useEffect(() => {
    const saved = readChoice()
    setChoice(saved)
    setOpen(saved === null)
    const reopen = () => { setOpen(true); requestAnimationFrame(() => box.current?.focus()) }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const decide = useCallback((v: Choice) => {
    try { localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() })) } catch { /* ignore */ }
    setOpen(false)
    if (v === 'no') {
      clearAnalyticsCookies()
      // Tag Manager ya cargado no se puede descargar: se recarga sin él
      if (choice === 'yes') { location.reload(); return }
    }
    setChoice(v)
  }, [choice])

  const btn = 'flex-1 sm:flex-none min-h-11 px-5 rounded-lg border border-white/20 bg-white/8 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer'

  return (
    <>
      {choice === 'yes' && (
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-M92N2PQ9');`}
        </Script>
      )}
      {open && (
        <section ref={box} tabIndex={-1} aria-label={t.cookies.title}
          className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0b1220] p-4 sm:p-5 shadow-2xl shadow-black/70 outline-none sm:flex sm:items-center sm:gap-6">
          <p className="text-sm leading-relaxed text-slate-300">
            {t.cookies.text}{' '}
            <Link href="/legal#privacidad" className="text-white underline underline-offset-2 hover:text-slate-200">{t.cookies.more}</Link>
          </p>
          <div className="mt-3 flex gap-2 sm:mt-0 sm:flex-shrink-0">
            <button type="button" onClick={() => decide('no')} className={btn}>{t.cookies.reject}</button>
            <button type="button" onClick={() => decide('yes')} className={btn}>{t.cookies.accept}</button>
          </div>
        </section>
      )}
    </>
  )
}
