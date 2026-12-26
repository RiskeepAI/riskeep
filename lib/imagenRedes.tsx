import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// Imagen para compartir en redes (WhatsApp, X, LinkedIn, Telegram…): la portada de noche
export const TAMANO = { width: 1200, height: 630 }

const PISOS = [[0, 560], [150, 520], [390, 470], [640, 500], [820, 400], [1010, 300]] // [x, y]

export async function imagenRedes(lineas: string[], pie: string) {
  const logo = await readFile(join(process.cwd(), 'public/images/logo-r.png'))
  // Ojo: logo-r.png es en realidad un JPEG (por eso el tipo del data URI)
  const logoSrc = `data:image/jpeg;base64,${logo.toString('base64')}`
  const linea = PISOS.map(([, y], i) => `${i ? 'V' : 'M0 '}${y}H${PISOS[i + 1]?.[0] ?? 1200}`).join('')
  const ventanas = PISOS.flatMap(([x, y], i) => {
    const fin = PISOS[i + 1]?.[0] ?? 1200, r = []
    for (let vy = y + 28; vy < 630; vy += 50) for (let vx = x + 24; vx < fin - 36; vx += 46)
      r.push(<rect key={`${vx}-${vy}`} x={vx} y={vy} width="22" height="30" fill={(vx * 3 + vy) % 7 < 2 ? '#f5b647' : '#1d3a6e'} />)
    return r
  })

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '56px 64px', background: '#061230', color: '#eaf2ff', position: 'relative' }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d={`${linea}V630H0Z`} fill="#0b1f45" />
          {ventanas}
          <path d={linea} fill="none" stroke="#f7b21b" strokeWidth="6" />
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={56} height={56} style={{ borderRadius: 12 }} alt="" />
          <span style={{ fontSize: 36, fontWeight: 700 }}>Riskeep</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40, fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
          {lineas.map(l => <span key={l}>{l}</span>)}
        </div>
        <div style={{ marginTop: 22, fontSize: 32, color: '#f5b647' }}>{pie}</div>
      </div>
    ),
    TAMANO,
  )
}
