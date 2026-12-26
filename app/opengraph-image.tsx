import { imagenRedes } from '@/lib/imagenRedes'

export const alt = 'ARIA, bot de trading para Bitget. El mercado no duerme. Tú sí.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return imagenRedes(['El mercado no duerme.', 'Tú sí.'], 'ARIA, bot de trading para Bitget. Demo gratis.')
}
