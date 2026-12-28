/* Sons curtos e baixos, feitos na hora. Começam desligados (Ajustes, Sons). */
import { estado } from './estado'

type Som = 'feito' | 'desfeito' | 'luma' | 'festa'
let c: AudioContext | undefined
function nota(hz: number, em: number, dura: number, forma: OscillatorType = 'sine', volume = .06) {
  const t = c!.currentTime + em, o = c!.createOscillator(), g = c!.createGain()
  o.type = forma; o.frequency.setValueAtTime(hz, t)
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dura)
  o.connect(g).connect(c!.destination); o.start(t); o.stop(t + dura + .05)
}
// pentatônica: qualquer combinação soa bem, como um sino de vento
const SINO = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]
export function tocar(som: Som) {
  if (!estado().config.sons) return
  try {
    c ??= new AudioContext(); if (c.state === 'suspended') void c.resume()
    if (som === 'feito') { nota(SINO[2], 0, .5); nota(SINO[4], .08, .8) }
    else if (som === 'desfeito') nota(SINO[0], 0, .3, 'triangle', .04)
    else if (som === 'luma') { const i = Math.floor(Math.random() * 4); nota(SINO[i], 0, .35, 'triangle'); nota(SINO[i + 2], .1, .5, 'triangle') }
    else SINO.forEach((n, i) => nota(n, i * .11, 1.4))
  } catch { /* aparelho sem áudio */ }
}
