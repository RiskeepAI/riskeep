import { imagenRedes } from '@/lib/imagenRedes'

export const alt = 'ARIA, trading bot for Bitget. Markets don’t sleep. You do.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return imagenRedes(['Markets don’t sleep.', 'You do.'], 'ARIA, trading bot for Bitget. Free demo.')
}
