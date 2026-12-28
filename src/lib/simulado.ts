import type { Simulado } from './tipos'
/** só conta o que já tem gabarito */
export function acertos(s: Pick<Simulado, 'marcou' | 'gabarito'>) {
  const vale = s.gabarito.map((g, i) => ({ g, i })).filter(x => x.g), erradas = vale.filter(x => s.marcou[x.i] !== x.g).map(x => x.i)
  return { corrigidas: vale.length, certas: vale.length - erradas.length, erradas }
}
