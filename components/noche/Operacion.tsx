'use client'

import { useEffect, useRef } from 'react'
import type { TextosOperacion } from './textos'

/* Una noche con ARIA, dibujada: el stop es el tejado y debajo se van apagando las luces.
   Se reproduce sola al verla, alterna noche buena y mala, y se puede arrastrar o pausar. */

type Noche = { pts: number[][]; say: number[]; P: number[]; S: number[]; ms: number }

const N = 300
const GAP = 0.15        // distancia al stop inicial = 1R
const UN_R = 3          // € que se arriesgan: 0,3 % de 1.000 €
const HORAS = 8.5       // de 23:00 a 07:30

function noche(ms: number, pts: number[][], say: number[]): Noche {
  let seed = 7, n = 0
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
  const P: number[] = [], S: number[] = []
  let s = pts[0][1] - GAP
  for (let i = 0; i <= N; i++) {
    const t = i / N
    let k = 1
    while (pts[k][0] < t) k++
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], u = (t - x0) / (x1 - x0)
    n = n * 0.72 + rnd() * 0.016
    const y = y0 + (y1 - y0) * u * u * (3 - 2 * u) + (i ? n : 0)
    if (i && i % 18 === 0 && y - GAP > s + 0.03) s = y - GAP // el stop sube con el precio y nunca baja
    P.push(Math.max(y, s)); S.push(s)
    if (y <= s) break
  }
  return { pts, say, P, S, ms }
}

const NOCHES: Record<'a' | 'b', Noche> = {
  a: noche(15000, [[0, .24], [.07, .3], [.14, .25], [.28, .5], [.36, .44], [.5, .68], [.58, .61], [.72, .9], [.8, .83], [.88, .86], [1, .66]], [0, .16, .31, .42, .79, .995]),
  b: noche(11000, [[0, .52], [.1, .53], [.22, .48], [.36, .52], [.52, .46], [.66, .48], [.8, .42], [1, .34]], [0, .2, .7, .995]),
}

const azar = (k: number) => { const v = Math.sin(k * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v) }
const euros = (v: number, en: boolean) => {
  const c = Math.abs(v).toLocaleString(en ? 'en-GB' : 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return `${v < 0 ? '−' : '+'}${en ? `€${c}` : `${c} €`}`
}
const mezcla = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`

export default function Operacion({ x: tx, en }: { x: TextosOperacion; en: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const q = <T extends Element>(s: string) => root.querySelector<T>(s)!
    const stage = q<HTMLElement>('.stage'), svg = q<SVGElement>('.stage svg'), range = q<HTMLInputElement>('input')
    const msg = q<HTMLElement>('.msg'), hora = q<HTMLElement>('.hora'), dinero = q<HTMLElement>('.dinero b'), rotulo = q<HTMLElement>('.dinero span')
    const boton = q<HTMLButtonElement>('.pausa'), tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-case]')]
    const ac = new AbortController(), on = (el: Element, ev: string, fn: (e: never) => void) => el.addEventListener(ev, fn as EventListener, { signal: ac.signal })

    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id: 'a' | 'b' = 'a', cur = NOCHES.a
    let W = 0, H = 0, pad = 0, top = 0
    let p = quieto ? 0.64 : 0, auto = !quieto, visible = false, espera = 0, raf = 0, antes = 0, pintado = 0

    const X = (i: number) => pad + i / (cur.P.length - 1) * (W - 2 * pad - (W > 640 ? 96 : 76))
    const Y = (v: number) => H - 30 - v * (H - 30 - top) / 0.95

    function draw() {
      const end = cur.P.length - 1, i = Math.round(p * end), x = X(i), big = W > 640
      range.value = String(Math.round(p * 1000))
      range.style.setProperty('--p', p * 100 + '%')

      let pr = '', roof = `M${X(0)} ${Y(cur.S[0])}`
      for (let k = 0; k <= i; k++) {
        if (k && cur.S[k] !== cur.S[k - 1]) roof += `H${X(k).toFixed(1)}V${Y(cur.S[k]).toFixed(1)}`
        pr += (k ? 'L' : 'M') + X(k).toFixed(1) + ' ' + Y(cur.P[k]).toFixed(1)
      }
      roof += `H${x.toFixed(1)}`

      // Cada escalón del stop es un edificio. De madrugada se apagan las luces; por la mañana vuelven.
      const luz = p > 0.9 ? 3 : Math.max(0.6, 5 * (1 - p / 0.7))
      let town = ''
      for (let k = 0, b = 0; k <= i; b++) {
        let e = k
        while (e < end && cur.S[e + 1] === cur.S[k]) e++
        const x0 = X(k), x1 = X(Math.min(end, e + 1)), y = Y(cur.S[k]), bw = x1 - x0
        town += `<svg x="${x0}" y="${y}" width="${Math.max(0, Math.min(x, x1) - x0)}" height="${H - y}"><rect width="100%" height="100%" fill="${b % 2 ? 'var(--wall2)' : '#0e2653'}"/>`
        const lw = big ? 64 : 38, lh = lw * 1.2, life = bw > lw + 26 && H - y > lh + 44, m = big ? 16 : 9
        const y0 = life ? lh + m * 2.1 : m * 1.3
        if (life) {
          const c = Math.max(1, Math.floor((bw - m) / (lw * 2.1)))
          for (let j = 0; j < c; j++) {
            const quien = (b + j) % 3 === 1 ? 'cat' : p > 0.92 ? 'cafe' : p > 0.3 + (b % 3) * 0.12 ? 'sleep' : ['cafe', 'read', 'dinner'][(b + j) % 3]
            town += `<use href="#v-${quien}" x="${(bw / c) * (j + .5) - lw / 2}" y="${m * 1.2}" width="${lw}" height="${lh}"/>`
          }
        }
        const ww = (big ? [13, 20, 10, 26] : [9, 13, 8, 15])[b % 4], wh = (big ? [22, 16, 26, 18] : [14, 11, 16, 12])[b % 4]
        const c = Math.max(1, Math.floor((bw - m) / (ww * 2))), g = (bw - c * ww) / (c + 1)
        let si = '', no = ''
        for (let r = 0; y0 + r * wh * 1.75 < H - y; r++) for (let j = 0; j < c; j++) {
          const d = `M${(g + j * (ww + g)).toFixed(1)} ${(y0 + r * wh * 1.75).toFixed(1)}h${ww}v${wh}h-${ww}z`
          if ((j * 7 + r * 5 + b * 3 + j * r) % 9 < luz) si += d; else no += d
        }
        town += `<path d="${no}" fill="#24427a"/><path d="${si}" fill="var(--lit)"/></svg>`
        k = e + 1
      }

      const alba = Math.max(0, (p - 0.82) / 0.18), closed = i === end
      stage.style.backgroundColor = mezcla([6, 18, 48], [30, 78, 124], alba)
      let estrellas = ''
      for (let k = 0; k < 34; k++) estrellas += `<circle cx="${(azar(k) * W).toFixed(0)}" cy="${(azar(k + 50) * H * .6).toFixed(0)}" r="${k % 5 ? 1 : 1.7}"/>`

      const py = Y(cur.P[i]), sy = Y(cur.S[i]), ey = Y(cur.P[0]), ax = x + 16, sep = Math.max(0, 24 - (sy - py)) / 2
      svg.innerHTML = `<g fill="#dfe8fb" opacity="${(0.55 * (1 - alba)).toFixed(2)}">${estrellas}</g>
        <path d="M${X(0)} ${ey}H${W - pad}" stroke="#5b76ab" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>
        <text x="${W - pad}" y="${ey - 12}" text-anchor="end" fill="#b4c5e2">${tx.entrada}</text>${town}
        <path d="${roof}" fill="none" stroke="var(--amber)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="${pr}" fill="none" stroke="#dbe6ff" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="${X(0)}" cy="${ey}" r="5" fill="#dbe6ff"/>` + (closed
        ? `<circle cx="${x}" cy="${sy}" r="8" fill="var(--sky)" stroke="#fff" stroke-width="3"/><text x="${ax}" y="${sy + 6}" fill="#fff">${tx.cerrada}</text>`
        : `<path d="M${x} ${py}V${sy}" stroke="#7f97c9" stroke-width="1.5"/><circle cx="${x}" cy="${py}" r="6" fill="#fff"/><text x="${ax}" y="${py - sep + 6}" fill="#fff">${tx.precio}</text><text x="${ax}" y="${sy + sep + 6}" fill="var(--amber)">${tx.stop}</text>`)

      // Lo que ganarías o perderías si el stop saltara en este momento
      const v = (cur.S[i] - cur.P[0]) / GAP * UN_R
      dinero.textContent = euros(v, en)
      dinero.dataset.signo = v < 0 ? 'mal' : 'bien'
      rotulo.textContent = closed ? tx.resultado : tx.si
      const min = Math.floor((23 * 60 + p * HORAS * 60) / 5) * 5 % 1440
      hora.textContent = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
      let m = ''
      cur.say.forEach((a, k) => { if (p >= a) m = tx[id][k] })
      if (msg.textContent !== m) { msg.textContent = m; range.setAttribute('aria-valuetext', m) }
    }

    function elegir(n: 'a' | 'b', desde: number) {
      id = n; cur = NOCHES[n]; p = desde; espera = 0
      for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.case === n))
      draw()
    }
    function tick(t: number) {
      const dt = Math.min(64, t - (antes || t)); antes = t
      if (p < 1) { p = Math.min(1, p + dt / cur.ms); if (t - pintado > 30 || p === 1) { pintado = t; draw() } }
      else if ((espera += dt) > 3800) elegir(id === 'a' ? 'b' : 'a', 0)
      raf = requestAnimationFrame(tick)
    }
    function marcha() {
      cancelAnimationFrame(raf); raf = 0; antes = 0
      if (auto && visible) raf = requestAnimationFrame(tick)
      boton.dataset.auto = String(auto)
      boton.setAttribute('aria-label', auto ? tx.pausar : tx.reproducir)
    }
    const mano = (v: number) => { auto = false; marcha(); p = Math.max(0, Math.min(1, v)); draw() }

    const ro = new ResizeObserver(() => {
      W = stage.clientWidth; H = stage.clientHeight
      pad = parseFloat(getComputedStyle(q('.op-head')).paddingLeft); top = W > 640 ? 150 : 236
      draw()
    })
    ro.observe(stage)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; marcha() }, { threshold: 0.35 })
    io.observe(stage)

    on(range, 'input', () => mano(+range.value / 1000))
    on(boton, 'click', () => { auto = !auto; if (auto && p >= 1) p = 0; marcha() })
    for (const t of tabs) on(t, 'click', () => { elegir(t.dataset.case as 'a' | 'b', quieto ? 1 : 0); auto = !quieto; marcha() })
    // También se arrastra encima del dibujo
    let drag = false
    const at = (e: PointerEvent) => { const r = stage.getBoundingClientRect(), a = X(0), b = X(cur.P.length - 1); mano((e.clientX - r.left - a) / (b - a)) }
    on(stage, 'pointerdown', (e: PointerEvent) => { drag = true; stage.setPointerCapture(e.pointerId); at(e) })
    on(stage, 'pointermove', (e: PointerEvent) => { if (drag) at(e) })
    for (const n of ['pointerup', 'pointercancel']) on(stage, n, () => { drag = false })

    return () => { ac.abort(); ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf) }
  }, [tx, en])

  return (
    <section id="proteccion" ref={ref}>
      <div className="in op-head">
        <h2>{tx.h.split('\n')[0]} <br />{tx.h.split('\n')[1]}</h2>
        <div className="seg" role="group" aria-label={tx.ejemplo}>
          <button type="button" aria-pressed="true" data-case="a">{tx.buena}</button>
          <button type="button" aria-pressed="false" data-case="b">{tx.mala}</button>
        </div>
      </div>
      <div className="stage">
        <svg aria-hidden="true" />
        <div className="relato"><p className="hora">23:00</p><p className="msg" /></div>
        <p className="dinero"><span>{tx.si}</span><b /></p>
      </div>
      <div className="in ctl">
        <button className="pausa" type="button" data-auto="true" aria-label={tx.pausar}><i aria-hidden="true" /></button>
        <input type="range" min="0" max="1000" defaultValue="0" aria-label={tx.avanzar} />
      </div>
      <div className="in foot">
        {tx.foot.map(f => <p key={f}>{f}</p>)}
      </div>
    </section>
  )
}
