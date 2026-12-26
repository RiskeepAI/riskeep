'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useT, useLang, useHome } from '@/lib/i18n/LanguageContext'
import type { Lang } from '@/lib/i18n/translations'

/* La portada tiene una dirección por idioma (/ y /en); el resto cambia sin salir de la página */
function LangSelector() {
  const { lang, setLang } = useLang()
  const t = useT()
  const router = useRouter()
  const path = usePathname()
  const pick = (l: Lang) => {
    setLang(l)
    if (path === '/' || path === '/en') router.push(l === 'en' ? '/en' : '/')
  }
  return (
    <div role="group" aria-label={t.nav.language} className="flex">
      {(['es', 'en'] as const).map(l => (
        <button key={l} type="button" lang={l} aria-pressed={l === lang} onClick={() => pick(l)}
          aria-label={l === 'es' ? 'Español' : 'English'}
          className={`min-h-11 min-w-11 cursor-pointer text-base font-semibold uppercase underline-offset-8 ${l === lang ? 'text-ink underline decoration-amber decoration-2' : 'text-ink-2 hover:text-ink'}`}>
          {l}
        </button>
      ))}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const t = useT()
  const home = useHome()
  // Las anclas (#markets…) llevan a la portada desde otras páginas
  const base = usePathname() === home ? '' : home

  const links = [
    { href: '/aria',                 label: t.nav.aria    },
    { href: `${base}#markets`,      label: t.nav.markets },
    { href: `${base}#transparency`, label: t.nav.results },
    { href: `${base}#pricing`,      label: t.nav.pricing },
    { href: '/novedades',            label: t.footer.news },
  ]
  const enlace = 'inline-flex min-h-11 items-center whitespace-nowrap text-ink underline-offset-8 decoration-amber decoration-2 hover:underline'

  return (
    <header className="sticky top-0 z-50 bg-sky">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-dark">{t.nav.skip}</a>
      <div className="flex h-[70px] items-center justify-between gap-4 px-[clamp(20px,6.25vw,120px)]">
        <Link href={home} className="flex min-h-11 items-center gap-2.5">
          <Image src="/images/logo-r.png" alt="" width={36} height={36} className="rounded-lg" />
          <span className="font-heading text-[21px] font-bold tracking-tight text-ink [font-stretch:112%] max-[400px]:text-lg">Riskeep</span>
        </Link>

        <nav aria-label={t.footer.navLabel} className="hidden items-center gap-[clamp(18px,2.2vw,36px)] text-[17px] lg:flex">
          {links.map(l => <Link key={l.href} href={l.href} className={enlace}>{l.label}</Link>)}
        </nav>

        <div className="flex items-center gap-2 text-[17px]">
          <div className="hidden lg:block"><LangSelector /></div>
          <Link href="/login" className={`${enlace} px-3 max-lg:hidden`}>{t.nav.signIn}</Link>
          <Link href="/register" className="inline-flex min-h-[46px] items-center whitespace-nowrap rounded-xl bg-amber px-4 text-base font-bold text-dark transition-colors hover:bg-[#ffc848]">{t.nav.startFree}</Link>
          <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="menu-movil"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu} className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center text-ink lg:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="border-t border-line bg-sky px-[clamp(20px,6.25vw,120px)] pb-5 lg:hidden">
        <nav aria-label={t.footer.navLabel} className="flex flex-col">
          {[...links, { href: '/login', label: t.nav.signIn }].map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-[52px] items-center border-b border-line text-lg text-ink">{l.label}</Link>
          ))}
        </nav>
        <div className="mt-3"><LangSelector /></div>
      </div>
    </header>
  )
}
