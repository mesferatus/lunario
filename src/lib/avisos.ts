import type { Estado } from './tipos'
import { diaDe } from './rotina'
import { avisosDoBem } from './bem'
import { resumir } from './ciclo'
import { falaHora, hoje, ler, mais, minutos } from './datas'
import { daqui } from './aparelho'
import { nativo } from './nativo'
import { pc } from './versao'

export interface Aviso { id: number; quando: Date; titulo: string; texto: string; ir: string }
const DIAS_A_FRENTE = 10
/** Da rotina, no máximo 4 por dia: resumo da manhã, início da noite, preparar amanhã e hora de dormir. As pendências com hora têm o seu próprio. */
export const planejar = (e: Estado, agora = new Date()): Aviso[] => [...daRotina(e, agora), ...avisosDoBem(e, agora)]
function daRotina(e: Estado, agora: Date): Aviso[] {
  const l = e.config.lembretes, out: Aviso[] = [], h0 = hoje()
  if (!l.ligado) return out
  for (let i = 0; i < DIAS_A_FRENTE; i++) {
    const data = mais(h0, i), bs = diaDe(e, data); if (!bs.length) continue
    const por = (n: number, hora: string, titulo: string, texto: string, ir = 'hoje') => { const q = ler(data); q.setMinutes(minutos(hora)); if (q > agora) out.push({ id: i * 10 + n + 1, quando: q, titulo, texto, ir }) }
    const marcas = bs.filter(b => b.marca && b.tipo !== 'cuidado'), noite = marcas.find(b => minutos(b.ini) >= 17 * 60)
    const pend = e.pendencias.filter(p => !p.feita && !p.largada && p.data === data).length
    if (l.manha) por(0, l.hora || '06:20', 'Bom dia!', [...marcas.map(b => `${falaHora(b.ini)} ${b.nome}`), pend ? `${pend} ${pend === 1 ? 'pendência' : 'pendências'}` : ''].filter(Boolean).join(' · ') || 'Hoje está leve.')
    if (l.noite && noite) por(1, noite.ini, noite.nome, noite.tipo === 'aula' ? 'Boa aula!' : 'Tudo pronto para começar.', noite.tipo === 'treino' ? 'treino' : noite.tipo === 'ita' ? 'ita' : 'hoje')
    const sk = bs.find(b => b.id.endsWith(':skincare')), dormir = bs.find(b => b.id.endsWith(':dormir'))
    if (l.preparar && sk) por(2, sk.ini, 'Preparar o dia seguinte', 'Skincare e separar as coisas de amanhã.')
    if (l.dormir && dormir) por(3, dormir.ini, 'Hora de dormir', 'A lua cuida do resto.')
  }
  const em = (data: string, hora: string, antes = 0) => { const q = ler(data); q.setMinutes(minutos(hora) - antes); return q }, limite = mais(h0, 45)
  if (l.pendencias) {
    const xs: Omit<Aviso, 'id'>[] = []
    for (const p of e.pendencias) if (!p.feita && !p.largada && p.data && p.hora && p.data <= limite && p.avisar !== -1) xs.push({ quando: em(p.data, p.hora, p.avisar), titulo: p.texto, texto: p.avisar ? `${p.avisar >= 1440 ? 'Amanhã, às' : 'Às'} ${falaHora(p.hora)}` : 'É agora.', ir: 'hoje' })
    for (const c of e.cuidados) if (c.marcado && c.marcado.data <= limite) xs.push({ quando: c.marcado.hora ? em(c.marcado.data, c.marcado.hora, 60) : em(c.marcado.data, '09:00'), titulo: c.nome, texto: c.marcado.hora ? `Hoje, às ${falaHora(c.marcado.hora)}` : 'É hoje.', ir: 'cuidados' })
    out.push(...xs.filter(x => x.quando > agora).sort((a, b) => +a.quando - +b.quando).slice(0, 60).map((x, i) => ({ ...x, id: 1001 + i })))
  }
  // a tela bloqueada é pública: o texto não diz do que se trata
  if (l.ciclo) { const p = resumir(e.ciclo.periodos, h0).proximo; if (p) { const q = em(mais(p, -2), '09:00'); if (q > agora) out.push({ id: 901, quando: q, titulo: `Um recado da ${e.config.nomeLuma}`, texto: 'Toque para ver.', ir: 'ciclo' }) } }
  return out
}
export async function permitir(): Promise<boolean> {
  if (nativo) return (await (await import('@capacitor/local-notifications')).LocalNotifications.requestPermissions()).display === 'granted'
  return typeof Notification !== 'undefined' && await Notification.requestPermission() === 'granted'
}
const DESCANSO = 9001
const RELOGIOS = { descanso: [9001, 'Descanso terminado', 'Próxima série!', 'treino'], foco: [9002, 'Foco terminado', 'Hora de uma pausa.', 'hoje'], simulado: [9003, 'O tempo do simulado acabou', 'Toque para corrigir.', 'ita/provas'], cardio: [9004, 'Meta de cardio alcançada', 'Pode desacelerar.', 'treino/cardio'] } as const
/** toca no fim de um relógio mesmo com a tela apagada; zero cancela */
export async function avisarFim(qual: keyof typeof RELOGIOS, fim: number, corpo?: string) {
  const [id, titulo, texto, ir] = RELOGIOS[qual], canal = qual === 'descanso' ? 'descanso' : 'relogios'
  if (!nativo) return
  const { LocalNotifications: L } = await import('@capacitor/local-notifications')
  await L.cancel({ notifications: [{ id }] })
  if (!fim || fim < Date.now() + 1500 || (await L.checkPermissions()).display !== 'granted') return
  await L.createChannel(qual === 'descanso' ? { id: canal, name: 'Fim do descanso', description: 'Entre as séries do treino', importance: 4, vibration: true } : { id: canal, name: 'Fim do tempo', description: 'Foco, simulado e cardio', importance: 4, vibration: true })
  await L.schedule({ notifications: [{ id, title: titulo, body: corpo || texto, channelId: canal, extra: { ir }, schedule: { at: new Date(fim), allowWhileIdle: true } }] })
}
let ultimo = ''
/** no Windows quem conta o tempo é o próprio programa, que fica perto do relógio */
async function agendarPC(e: Estado) {
  if (!pc?.avisos) return
  const { avisosPC } = daqui(), xs = avisosPC ? planejar({ ...e, config: { ...e.config, lembretes: { ...e.config.lembretes, ligado: true } } }).map(({ quando, titulo, texto, ir }) => ({ quando: +quando, titulo, texto, ir })) : [], marca = JSON.stringify([avisosPC, xs]); if (marca === ultimo) return
  ultimo = marca; await pc.avisos(xs, avisosPC)
}
export async function agendar(e: Estado) {
  if (!nativo) return agendarPC(e)
  const xs = planejar(e), marca = JSON.stringify(xs); if (marca === ultimo) return
  ultimo = marca
  const { LocalNotifications: L } = await import('@capacitor/local-notifications'), { notifications: v } = await L.getPending()
  const meus = v.filter(n => n.id < DESCANSO); if (meus.length) await L.cancel({ notifications: meus.map(n => ({ id: n.id })) })
  if (!xs.length || (await L.checkPermissions()).display !== 'granted') return
  await L.createChannel({ id: 'rotina', name: 'Rotina', description: 'Os lembretes do dia', importance: 4 })
  await L.schedule({ notifications: xs.map(x => ({ id: x.id, title: x.titulo, body: x.texto, channelId: 'rotina', extra: { ir: x.ir }, schedule: { at: x.quando, allowWhileIdle: true } })) })
}
