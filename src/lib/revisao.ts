import type { Estado } from './tipos'
import { mais } from './datas'

export const ESCADA = [1, 3, 7, 16, 35]
export const POR_DIA = 15
/** lembrou sobe um degrau; não lembrou volta para amanhã */
export function proximaRevisao(atual: { passo: number } | undefined, lembrei: boolean, hoje: string) {
  const passo = lembrei ? Math.min((atual?.passo ?? -1) + 1, ESCADA.length - 1) : 0
  return { passo, vence: mais(hoje, ESCADA[passo]) }
}
/** o que volta hoje, os mais antigos primeiro, sem passar do limite do dia */
export function paraHoje(e: Pick<Estado, 'revisao' | 'revistos'>, hoje: string) {
  const vagas = Math.max(0, POR_DIA - (e.revistos[hoje] ?? 0))
  return Object.entries(e.revisao).filter(([, r]) => r.vence <= hoje).sort((a, b) => a[1].vence.localeCompare(b[1].vence)).slice(0, vagas).map(([id]) => id)
}
export function responder(e: Estado, id: string, lembrei: boolean, hoje: string, conta = true) {
  // lembrar de novo antes do dia de voltar não sobe degrau: senão três toques seguidos mandavam o cartão para daqui a uma semana
  const r = e.revisao[id]; if (!(lembrei && r && r.vence > hoje)) e.revisao[id] = proximaRevisao(r, lembrei, hoje)
  if (conta) e.revistos[hoje] = (e.revistos[hoje] ?? 0) + 1
}
