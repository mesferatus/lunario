import type { Cuidado, Estado } from './tipos'
import { diaSemana, mais, maisMeses } from './datas'

/** Conta a partir da última vez. Sem intervalo, não há próxima data. */
export function proximaVez(c: Cuidado): string | undefined {
  if (!c.ultima || !c.cada) return undefined
  let d = c.unidade === 'meses' ? maisMeses(c.ultima, c.cada) : mais(c.ultima, c.cada)
  if (c.fds) while (![0, 6].includes(diaSemana(d))) d = mais(d, 1)
  return d
}
/** "fiz hoje": entra no histórico e o horário marcado que já chegou sai */
export function fazer(c: Cuidado, dia: string) {
  c.historico = [...new Set([...(c.historico ?? []), ...(c.ultima ? [c.ultima] : []), dia])].sort().slice(-60); c.ultima = c.historico.at(-1)
  if (c.marcado && c.marcado.data <= dia) delete c.marcado
}
/** o que aparece em Hoje: venceu, ou é da casa, nunca foi feito e é fim de semana */
export const cuidadosDe = (e: Estado, data: string) => data < e.config.inicio ? [] : e.cuidados.filter(c => { const p = proximaVez(c); return p ? p <= data : c.grupo === 'casa' && !c.ultima && !!c.cada && [0, 6].includes(diaSemana(data)) })
