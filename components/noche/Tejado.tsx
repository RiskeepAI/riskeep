/* El tejado de la portada, para las páginas interiores: la línea del stop y, debajo, ventanas.
   vida: 'formulario' enciende ventanas al rellenar cada campo; 'llena', todas; 'vacia', solo una. */
const PISOS = [[0, 118], [170, 92], [400, 104], [560, 66], [830, 78], [1010, 40], [1270, 14]] // [x, y]
const W = 1440, H = 170

export default function Tejado({ className = '', vida }: { className?: string; vida?: 'formulario' | 'llena' | 'vacia' }) {
  let linea = '', no = '', una = ''
  const si = ['', '', ''], extra = ['', '', '', '']
  PISOS.forEach(([x, y], i) => {
    const fin = PISOS[i + 1]?.[0] ?? W
    linea += `${i ? 'V' : `M0 `}${y}H${fin}`
    const c = Math.floor((fin - x - 20) / 34), g = (fin - x - c * 16) / (c + 1)
    for (let r = 0; y + 46 + r * 34 <= H; r++) for (let j = 0; j < c; j++) {
      const v = `M${(x + g + j * (16 + g)).toFixed(1)} ${y + 22 + r * 34}h16v20h-16z`
      const k = (j * 7 + r * 5 + i * 3) % 11
      no += v
      if (i === 3 && j === 3 && r === 1) una = v
      if (k < 2) si[(i + j + r) % 3] += v; else if (k < 10) extra[k % 4] += v
    }
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden className={`block h-[110px] w-full sm:h-[clamp(110px,11.8vw,230px)] ${className}`}>
      <path d={`${linea}V${H}H0Z`} fill="var(--color-wall)" />
      <path d={no} fill="#1d3a6e" />
      {vida === 'vacia'
        ? <path d={una} className="tejado-parpadeo" fill="var(--color-lit)" />
        : si.map((d, i) => <path key={i} d={d} className="tejado-luz" fill="var(--color-lit)" />)}
      {vida === 'llena' && extra.map((d, i) => <path key={i} d={d} className="tejado-luz" fill="var(--color-lit)" />)}
      {vida === 'formulario' && extra.map((d, i) => <path key={i} d={d} className={`tejado-campo tejado-campo-${i + 1}`} fill="var(--color-lit)" />)}
      <path d={linea} className="tejado-linea" pathLength={1} fill="none" stroke="var(--color-amber)" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  )
}
