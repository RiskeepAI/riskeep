import { Fragment } from 'react'
import Link from 'next/link'
import panelEs from '@/public/images/aria/panel-sencillo-es.webp'
import panelEn from '@/public/images/aria/panel-sencillo-en.webp'
import movilEs from '@/public/images/aria/posiciones-movil-es.webp'
import movilEn from '@/public/images/aria/posiciones-movil-en.webp'
import { BACKTEST } from '@/lib/data/backtest'
import { SUBSCRIPTIONS_OPEN } from '@/lib/launch'
import { translations, type Lang } from '@/lib/i18n/translations'
import { textos } from './textos'
import Operacion from './Operacion'
import { SIMBOLOS, CIUDAD, CIUDAD_MOVIL, AMANECER, HABITACIONES } from './arte'

const Dibujo = ({ svg, className }: { svg: string; className?: string }) => (
  <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />
)
const Ventana = ({ id }: { id: string }) => <svg viewBox="0 0 100 120" aria-hidden><use href={`#v-${id}`} /></svg>

const ICONOS = ['sleep', 'dinner', 'cafe', 'cat']
const FACHADA = ['cat', 'cafe', 'read', 'dinner', 'sleep', 'plant'] // una ventana por interruptor
const LUCES = [1, 0.5, 0.18, 0.18, 0.18] // ventanas encendidas: validada, en demo, en simulación
const CAPITAL = 1000
const RIESGO = 0.3 // % por operación, el valor de serie de ARIA

const Lineas = ({ t }: { t: string }) => t.split('\n').map((l, i) => i ? <Fragment key={i}> <br />{l}</Fragment> : l)

export default function Portada({ lang }: { lang: Lang }) {
  const x = textos[lang], t = translations[lang]
  const [panel, movil] = lang === 'en' ? [panelEn, movilEn] : [panelEs, movilEs]
  const n = (v: number, d = 2) => v.toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' })
  const eur = (v: number, d = 2) => { const c = n(Math.abs(v), d); return `${v < 0 ? '−' : '+'}${lang === 'en' ? `€${c}` : `${c} €`}` }
  const unR = CAPITAL * RIESGO / 100
  const pon = (s: string) => s.replace('{trades}', n(BACKTEST.trades, 0)).replace('{gana}', n(BACKTEST.winLoss, 1)).replace('{r}', n(unR, 0))
    .replace('{racha}', String(BACKTEST.maxConsecLosses)).replace('{riesgo}', n(RIESGO, 1)).replace('{capital}', n(CAPITAL, 0))
  const faqs = [{ q: x.faq.q, a: x.faq.a }, ...[0, 1, 3, 4, 5, 7, 8, 9, 10].map(i => t.faq.items[i])]
  return (
    <div className="noche">
      <Dibujo svg={SIMBOLOS} />
      <main id="contenido" tabIndex={-1} lang={lang}>
        {/* 1. La ciudad: el stop es el tejado */}
        <section id="inicio">
          <div className="in pitch">
            <p className="que">{x.que}</p>
            <h1><Lineas t={x.h1} /></h1>
            <div className="go">
              <Link className="btn" href="/register">{x.cta}</Link>
              <p>{x.sub}</p>
            </div>
          </div>
          <div className="city">
            <Dibujo svg={CIUDAD} className="d" />
            <Dibujo svg={CIUDAD_MOVIL} className="m" />
            <span className="lbl p">{x.precio}</span><span className="lbl s">{x.stop}</span>
            <a className="shot" href="/aria#app" aria-label={x.verAria}>
              <picture>
                <source media="(min-width: 861px)" srcSet={panel.src} width={panel.width} height={panel.height} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={movil.src} width={movil.width} height={movil.height} fetchPriority="high" alt={x.shotAlt} />
              </picture>
            </a>
          </div>
          <div className="vecinos" aria-hidden><Ventana id="cafe" /><Ventana id="cat" /><Ventana id="read" /><Ventana id="sleep" /></div>
          <div className="under in">
            {x.under.map(u => <p key={u}>{u}</p>)}
          </div>
        </section>

        {/* 2. Una operación que se puede recorrer */}
        <Operacion x={x.op} en={lang === 'en'} />

        {/* 3. Cómo decide: cuatro escalones, como el stop */}
        <section className="decide">
          <div className="in lim">
            <h2><Lineas t={x.decide.h} /></h2>
            <p>{x.decide.p}</p>
          </div>
          <ol className="escalera">
            {x.decide.items.map(([q, a], i) => <li key={q} style={{ '--i': i } as React.CSSProperties}><h3>{q}</h3><p>{a}</p></li>)}
          </ol>
        </section>

        {/* 4. Modos, interruptores y mercados */}
        <section id="features" className="modes in">
          {/* Con soporte, una sola habitación que cambia al bajar; si no, las tres en fila */}
          <div className="pista"><div className="fijo">
            <div className="lim">
              <h2><Lineas t={x.modos.h} /></h2>
              <p>{x.modos.p}</p>
            </div>
            <div className="rooms">
              {x.modos.items.map(([t, d], i) => (
                <div key={t}><Dibujo svg={HABITACIONES[i]} className="hab" /><div className="tx"><h3>{t}</h3><p>{d}</p></div></div>
              ))}
            </div>
          </div></div>
        </section>

        <section className="luces in">
          <h2><Lineas t={x.luces.h} /></h2>
          <div className="casa">
          <div className="cuadro">
            {x.luces.items.map(([nombre, d], i) => (
              <label key={nombre}>
                <input type="checkbox" role="switch" defaultChecked={i < 2} disabled={i < 2} />
                <span><b>{nombre}</b>{d}</span>
              </label>
            ))}
          </div>
          <div className="fachada" aria-hidden>
            {FACHADA.map(id => <div key={id}><Ventana id="off" /><Ventana id={id} /></div>)}
          </div>
          </div>
          <p className="soft">{x.luces.p}</p>
        </section>

        <section id="markets" className="barrio">
          <div className="in lim">
            <h2><Lineas t={x.barrio.h} /></h2>
            <p>{x.barrio.p}</p>
          </div>
          <div className="calle">
            {t.markets.items.map((m, i) => (
              <div key={m.name}>
                <div className="torre" aria-hidden>
                  {Array.from({ length: [32, 24, 20, 16, 20][i] }, (_, k) => <i key={k} className={(k * 7 + i * 3) % 16 < LUCES[i] * 16 ? 'on' : ''} />)}
                </div>
                <h3>{m.name}</h3>
                <p className="est">{m.state}</p>
                <p>{m.examples}</p>
              </div>
            ))}
            <svg className="coche" viewBox="0 0 150 40" aria-hidden>
              <path d="M96 22L150 12V36L96 28Z" fill="#ffe2a3" opacity=".45" />
              <path d="M4 32V22Q5 17 14 16L28 5Q31 3 36 3H60Q65 3 68 6L79 16L92 19Q97 21 97 26V32Z" fill="#060c18" />
              <path d="M22 16L32 7H44V16ZM48 7H60L69 16H48Z" fill="var(--lit)" /><path d="M4 22H9V26H4Z" fill="#ff8a7a" />
              <circle cx="24" cy="32" r="7" fill="#060c18" stroke="#36558c" strokeWidth="2" /><circle cx="77" cy="32" r="7" fill="#060c18" stroke="#36558c" strokeWidth="2" />
            </svg>
          </div>
          <p className="in soft nota">{x.barrio.nota} <Link href="/aria#mercados">{x.barrio.mas}</Link></p>
        </section>

        <section className="dudas in">
          <h2><Lineas t={x.dudas.h} /></h2>
          <dl>
            {x.dudas.items.map(([q, a], i) => (
              <div key={q}><Ventana id={ICONOS[i]} /><div><dt>{q}</dt><dd>{a}</dd></div></div>
            ))}
          </dl>
        </section>

        {/* 5. Sin humo: resultados, también en euros */}
        <section className="humo in">
          <h2>{x.humo.h}</h2>
          <p>{x.humo.p}</p>
          <table>
            <thead><tr>{x.humo.cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>{x.humo.items.map(([mal, bien]) => <tr key={mal}><td>{mal}</td><td>{bien}</td></tr>)}</tbody>
          </table>
        </section>
        <section id="transparency" className="in">
          <div className="res-head">
            <h2><Lineas t={pon(x.res.h)} /></h2>
            <p>{pon(x.res.p)}</p>
          </div>
          <figure className="diez">
            <div role="img" aria-label={pon(x.res.aria)}>
              {[0, 0, 1, 0, 0, 1, 0, 0, 1].map((g, i) => <span key={i} className={g ? 'g' : 'p'} />)}
            </div>
            <figcaption><span><b>{x.res.g}</b> {x.res.gd}</span><span><b>{x.res.m}</b> {x.res.md}</span></figcaption>
          </figure>
          <div className="dos">
            <div>
              <p className="fig">+{n(BACKTEST.expectancyR)}R</p>
              <p className="cap">{x.res.media}</p>
              <p className="eur">{pon(x.res.mediaE)} <b>{eur(unR * BACKTEST.expectancyR)}</b></p>
            </div>
            <div className="mal">
              <p className="fig">−{n(BACKTEST.maxDrawdownR, 1)}R</p>
              <p className="cap">{pon(x.res.caida)}</p>
              <p className="eur">{pon(x.res.caidaE)} <b>{eur(-unR * BACKTEST.maxDrawdownR, 0)}</b></p>
            </div>
          </div>
          <div className="letra">
            <p><b>{x.res.r}</b> {pon(x.res.rd)}</p>
            <p>{x.res.nota}</p>
          </div>
          <div className="reto">
            <p>{x.res.cta}</p>
            <Link className="btn" href="/register">{x.cta}</Link>
          </div>
        </section>

        {/* 6. A pie de calle */}
        <section id="pricing">
          <div className="in street">
            <div className="door">
              <div><h2><Lineas t={x.precioS.h} /></h2><p>{x.precioS.p}</p></div>
              <Link className="btn ink" href="/register">{x.cta}</Link>
            </div>
            <div className="shut">
              <div><h3>{SUBSCRIPTIONS_OPEN ? x.precioS.open : x.precioS.soon}</h3><p className="para">{x.precioS.para}</p></div>
              <div>{([['monthly', x.precioS.mes], ['yearly', x.precioS.ano]] as const).map(([plan, precio]) => (
                <p key={plan} className="fig">{SUBSCRIPTIONS_OPEN ? <Link href={`/login?plan=${plan}`}>{precio}</Link> : precio}</p>
              ))}</div>
            </div>
          </div>
          <div className="pave" aria-hidden />
          <details className="in incluye">
            <summary>{x.precioS.incluye}</summary>
            <ul>{t.pricing.featuresMonthly.map(f => <li key={f}>{f}</li>)}</ul>
          </details>
          <ol className="in pasos">
            {x.precioS.pasos.map(([t, d], i) => <li key={t}><span aria-hidden>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
        </section>

        <section id="faq" className="faq">
          <div className="in">
            <h2><Lineas t={x.faq.h} /></h2>
            <div>{faqs.map(f => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>

        {/* 7. Amanece: del marino al celeste del logo */}
        <section className="alba">
          <div className="in">
            <h2>{x.alba.h}</h2>
            <p>{x.alba.p}</p>
            <Link className="btn dia" href="/register">{x.cta}</Link>
          </div>
          <Dibujo svg={AMANECER} />
        </section>
        <p className="in riesgo"><b>{x.riesgo[0]}</b> {x.riesgo[1]} <Link href="/legal">{x.riesgo[2]}</Link></p>
      </main>
    </div>
  )
}
