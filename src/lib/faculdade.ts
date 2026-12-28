import type { Aula, Materia } from './tipos'
import { minutos } from './datas'

export const aulasDe = (m: Materia): Aula[] => [...(m.dia !== undefined ? [{ dia: m.dia, hora: m.hora, local: m.local }] : []), ...(m.outras ?? [])].sort((a, b) => (a.dia + 6) % 7 - (b.dia + 6) % 7 || minutos(a.hora ?? '0:0') - minutos(b.hora ?? '0:0'))
/** média com peso, e a nota que falta tirar no que ainda não tem nota */
export function notasDaMateria(m: Materia) {
  const com = m.prazos.filter(p => p.valor !== undefined), sem = m.prazos.filter(p => p.valor === undefined), peso = (p: { peso?: number }) => p.peso ?? 1, soma = com.reduce((s, p) => s + p.valor! * peso(p), 0), pc = com.reduce((s, p) => s + peso(p), 0), ps = sem.reduce((s, p) => s + peso(p), 0), alvo = m.media ?? 6
  if (!pc) return null
  return { media: soma / pc, alvo, faltam: sem.length, precisa: ps ? Math.max(0, (alvo * (pc + ps) - soma) / ps) : undefined }
}
