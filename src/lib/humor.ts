import { useEffect, useMemo, useState } from 'react'
import type { FALAS } from '../dados/falas'
import type { Humor } from '../pecas/Luma'
import { useFoco } from '../pecas/Foco'
import { hoje, minutos } from './datas'
import { useEstado } from './estado'
import { CURTOS, diaDe } from './rotina'
import type { Estado } from './tipos'

/** quanto do dia já foi feito: blocos marcáveis mais as pendências de hoje */
export function contaDoDia(e: Estado, h: string) {
  const dia = e.dias[h], feitos = dia?.feitos ?? [], marcas = diaDe(e, h).filter(b => b.marca && !b.opcional), pend = e.pendencias.filter(p => !p.largada && (p.feita ? p.feita === h : p.data === h)), corrido = !!dia?.corrido
  return { total: marcas.length + pend.length + (corrido ? 1 : 0), prontos: marcas.filter(b => feitos.includes(b.id)).length + pend.filter(p => p.feita).length + (corrido && CURTOS.some(c => feitos.includes(c.id)) ? 1 : 0) }
}
export function useAgora() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => { const f = () => setD(new Date()), t = setInterval(f, 30_000); addEventListener('visibilitychange', f); return () => { clearInterval(t); removeEventListener('visibilitychange', f) } }, [])
  return d
}
/** o que a Luma sente sai do dia de verdade */
export function useHumor(): { humor: Humor; cheia: number; falando: keyof typeof FALAS } {
  const e = useEstado(), agora = useAgora(), foco = useFoco(), h = hoje(), { prontos, total } = useMemo(() => contaDoDia(e, h), [e, h]), cheia = total ? prontos / total : 0, hora = agora.getHours(), min = hora * 60 + agora.getMinutes()
  const b = useMemo(() => diaDe(e, h), [e, h]).find(x => minutos(x.ini) <= min && min < minutos(x.fim)), tarde = hora >= 22 || hora < 5
  const humor: Humor = total && cheia === 1 ? 'festa' : foco ? 'foco' : tarde ? 'sono' : b?.tipo === 'treino' ? 'treino' : b && ['ita', 'estudos', 'facul', 'aula'].includes(b.tipo) ? 'foco' : 'animada'
  return { humor, cheia, falando: humor === 'festa' ? 'cheia' : h < e.config.inicio ? 'antes' : tarde ? (cheia < .3 && total > 0 && hora >= 22 ? 'vazia' : 'sono') : humor === 'treino' ? 'treino' : humor === 'foco' ? 'foco' : hora < 12 ? 'manha' : hora < 18 ? 'tarde' : 'noite' }
}
