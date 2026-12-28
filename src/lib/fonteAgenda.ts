import { useSyncExternalStore } from 'react'
import { enderecoValido, lerAgenda } from './agenda'
import { hoje } from './datas'
import { apagar, guardar, pegar } from './idb'
import { nativo } from './nativo'
import type { Evento } from './tipos'
import { pc } from './versao'

/** O endereço da agenda é um segredo: fica numa gaveta só deste aparelho, fora do backup e da sincronização. */
interface Gaveta { url: string; eventos: Evento[]; quando: number }
let g: Gaveta | null = null
const fs = new Set<() => void>(), toca = () => fs.forEach(f => f()), VAZIO: Evento[] = []
export const temAgenda = nativo || !!pc
export const useAgenda = () => useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => g)
export const useEventos = () => useAgenda()?.eventos ?? VAZIO
export const eventosAgora = () => g?.eventos ?? VAZIO
async function baixar(url: string): Promise<string> {
  if (pc?.agenda) return pc.agenda(url).catch(() => { throw new Error('O Google não respondeu ou o endereço mudou. Copie de novo o endereço secreto.') })
  const { CapacitorHttp } = await import('@capacitor/core'), r = await CapacitorHttp.get({ url, responseType: 'text', connectTimeout: 15_000, readTimeout: 30_000 })
  if (r.status !== 200) throw new Error(r.status === 404 ? 'O Google não achou esse endereço. Copie de novo o endereço secreto.' : 'O Google não respondeu agora.')
  return String(r.data)
}
export async function ligarAgenda(url: string) {
  const u = url.trim(); if (!enderecoValido(u)) throw new Error('Cole o “Endereço secreto no formato iCal”. Ele começa com https://calendar.google.com e termina em .ics')
  g = { url: u, eventos: lerAgenda(await baixar(u), hoje()), quando: Date.now() }; await guardar('agenda', g); toca()
}
export async function desligarAgenda() { g = null; await apagar('agenda'); toca() }
export async function atualizarAgenda(forcar = false) {
  if (g === null) { g = (await pegar<Gaveta>('agenda')) ?? null; if (g) toca() }
  if (!g || !temAgenda || !forcar && Date.now() - g.quando < 30 * 60_000) return
  const u = g.url, eventos = lerAgenda(await baixar(u), hoje()); if (g?.url !== u) return
  g = { url: u, eventos, quando: Date.now() }; await guardar('agenda', g); toca()
}
