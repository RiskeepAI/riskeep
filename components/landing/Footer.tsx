'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Instagram } from 'lucide-react'
import { CookieSettingsButton } from '@/components/ui/CookieConsent'
import { useT, useHome } from '@/lib/i18n/LanguageContext'

export default function Footer() {
  const t = useT()
  const portada = useHome()
  const home = usePathname() === portada ? '' : portada

  const enlace = 'inline-flex min-h-11 items-center text-base text-[#b4c3da] hover:text-white transition-colors'

  return (
    <footer className="bg-sky">
      <div className="wrap flex flex-col items-center gap-7 py-14 text-center">
        <Link href={portada} className="flex min-h-11 items-center gap-2.5">
          <Image src="/images/logo-r.png" alt="" width={36} height={36} className="rounded-lg" />
          <span className="font-heading text-xl font-bold tracking-tight text-white">Riskeep</span>
        </Link>
        <p className="max-w-md text-base text-[#b4c3da]">{t.footer.description}</p>

        <nav aria-label={t.footer.navLabel} className="flex max-w-3xl flex-wrap justify-center gap-x-7">
          {[
            { href: '/aria',             label: t.footer.aria      },
            { href: '/novedades',        label: t.footer.news      },
            { href: `${home}#features`,  label: t.footer.features  },
            { href: `${home}#pricing`,   label: t.footer.pricing   },
            { href: `${home}#faq`,       label: t.footer.faq       },
            { href: '/legal',            label: t.footer.legal     },
            { href: '/login',            label: t.footer.myAccount },
          ].map(({ href, label }) => <Link key={href} href={href} className={enlace}>{label}</Link>)}
          <CookieSettingsButton className={enlace} />
        </nav>

        <div className="flex flex-wrap justify-center gap-x-7">
          <a href="mailto:support@riskeep.com" className={enlace}>support@riskeep.com</a>
          <a href="https://www.instagram.com/riskeep.app" target="_blank" rel="noopener noreferrer" className={`${enlace} gap-2`}>
            <Instagram className="h-4 w-4" aria-hidden />Instagram
          </a>
        </div>

        <div className="space-y-3 text-[15px] text-[#b4c3da]">
          <p className="mx-auto max-w-3xl text-pretty">{t.footer.disclaimer}</p>
          <p>© {new Date().getFullYear()} Riskeep. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
