/** Um corpo articulado visto de lado. Ângulos em graus: membros 0 = para baixo, 90 = para a frente, 180 = para cima; tronco 0 = em pé, positivo = inclinado à frente. */
export type P = [number, number]
export const T = { coxa: 45, perna: 43, tronco: 49, braco: 28, ante: 26 }
export interface Membro { /** ângulos do primeiro osso e do segundo */ a?: P; /** ou o ponto em que a ponta apoia */ em?: P; /** pé ou nada */ pe?: number }
export interface Pose { ancora: 'quadril' | 'ombro' | 'pe'; em: P; tronco: number; cabeca?: number; perna: Membro; perna2?: Membro; braco: Membro; braco2?: Membro }
const rad = (g: number) => g * Math.PI / 180, grau = (r: number) => r * 180 / Math.PI
const ponta = ([x, y]: P, a: number, l: number): P => [x + Math.sin(rad(a)) * l, y + Math.cos(rad(a)) * l]
/** acha os dois ângulos que levam a ponta até o alvo; dobra = 1 joelho, -1 cotovelo */
export function alcanca(de: P, ate: P, l1: number, l2: number, dobra: 1 | -1): P {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.max(Math.abs(l1 - l2) + .1, Math.min(l1 + l2 - .1, Math.hypot(dx, dy))), f = grau(Math.atan2(dx, dy))
  const a = grau(Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), b = grau(Math.acos((l2 * l2 + d * d - l1 * l1) / (2 * l2 * d)))
  return [f + dobra * a, f - dobra * b]
}
export interface MembroPronto { ini: P; meio: P; fim: P; a: P; pe: number }
export interface Corpo { quadril: P; ombro: P; tronco: number; cabeca: number; perna: MembroPronto; perna2: MembroPronto; braco: MembroPronto; braco2: MembroPronto }
const monta = (ini: P, m: Membro, l1: number, l2: number, dobra: 1 | -1): MembroPronto => { const a = m.a ?? alcanca(ini, m.em!, l1, l2, dobra), meio = ponta(ini, a[0], l1); return { ini, meio, fim: ponta(meio, a[1], l2), a, pe: m.pe ?? 0 } }
export function corpo(p: Pose): Corpo {
  const sobe = (q: P): P => ponta(q, 180 - p.tronco, T.tronco)
  let quadril: P = p.em
  if (p.ancora === 'ombro') quadril = ponta(p.em, -p.tronco, T.tronco)
  if (p.ancora === 'pe') { const f = monta([0, 0], p.perna, T.coxa, T.perna, 1).fim; quadril = [p.em[0] - f[0], p.em[1] - f[1]] }
  const ombro = sobe(quadril)
  return { quadril, ombro, tronco: p.tronco, cabeca: p.cabeca ?? p.tronco, perna: monta(quadril, p.perna, T.coxa, T.perna, 1), perna2: monta(quadril, p.perna2 ?? p.perna, T.coxa, T.perna, 1), braco: monta(ombro, p.braco, T.braco, T.ante, -1), braco2: monta(ombro, p.braco2 ?? p.braco, T.braco, T.ante, -1) }
}
/** mistura duas poses com a mesma forma */
export function entre<V>(a: V, b: V, t: number): V {
  if (typeof a === 'number') return (a + ((b as number) - a) * t) as V
  if (Array.isArray(a)) return a.map((x, i) => entre(x, (b as unknown[])[i], t)) as V
  if (a && typeof a === 'object') return Object.fromEntries(Object.entries(a).map(([k, v]) => [k, entre(v, (b as Record<string, unknown>)[k], t)])) as V
  return a
}
