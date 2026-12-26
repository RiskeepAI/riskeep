'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { translations, Lang, T } from './translations'

/* ── Context type ─────────────────────────────────────────────────────────── */
type LangContextType = {
  lang:    Lang
  t:       T
  setLang: (l: Lang) => void
}

const LangCtx = createContext<LangContextType>({
  lang:    'es',
  t:       translations.es,
  setLang: () => {},
})

/* ── Provider ─────────────────────────────────────────────────────────────── */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [saved, setLangState] = useState<Lang>('es')
  // La portada manda por su dirección: / en español y /en en inglés
  const path = usePathname()
  const lang: Lang = path === '/en' ? 'en' : path === '/' ? 'es' : saved

  // Restore from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('rk-lang') as Lang
      if (saved && translations[saved]) setLangState(saved)
    } catch {
      // ignore (SSR / privacy mode)
    }
  }, [])

  // Quien entra por /en sigue en inglés en el resto de páginas
  useEffect(() => { if (path === '/en') setLang('en') }, [path])

  // Lectores de pantalla y traductores: el idioma del documento sigue al elegido
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  function setLang(l: Lang) {
    setLangState(l)
    try { localStorage.setItem('rk-lang', l) } catch { /* ignore */ }
  }

  return (
    <LangCtx.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LangCtx.Provider>
  )
}

/* ── Hooks ────────────────────────────────────────────────────────────────── */
/** Returns the full translation object for the current language */
export const useT    = (): T    => useContext(LangCtx).t
/** Returns lang + setLang for the language selector */
export const useLang = ()       => { const { lang, setLang } = useContext(LangCtx); return { lang, setLang } }
/** Portada en el idioma actual */
export const useHome = () => (useContext(LangCtx).lang === 'en' ? '/en' : '/')
