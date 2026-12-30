import type { Cardio, PlanoCardio } from './tipos'
import { FICHAS, FICHAS4, type Ficha } from '../dados/treino'

// ---------- plano de treino da própria pessoa ----------
/** um sinal só por ficha, para a ordem continuar valendo, e diferente das fichas prontas */
export const SINAIS = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ']
export const sinalLivre = (usa: string[]) => SINAIS.find(s => !usa.includes(s))
/** ponto de partida para quem não quer começar do zero */
export const sugestaoPara = (dias: number): Ficha[] => dias <= 3 ? FICHAS.slice(0, dias) : [...FICHAS4, ...(dias > 4 ? [FICHAS[1]] : []), ...(dias > 5 ? [FICHAS[2]] : [])]

// ---------- plano de cardio ----------
export const OBJETIVOS = [
  { id: 'folego', nome: 'Ganhar fôlego', texto: 'Um ritmo só, em que dê para conversar. O tempo cresce aos poucos.', tipos: ['bicicleta', 'eliptico', 'esteira', 'caminhada', 'natacao', 'remo'] },
  { id: 'intervalos', nome: 'Intervalado', texto: 'Trechos fortes curtos entre trechos leves. Os fortes crescem com as semanas.', tipos: ['bicicleta', 'eliptico', 'remo', 'esteira', 'escada'] },
  { id: 'correr', nome: 'Começar a correr', texto: 'Caminhada com trechos de corrida, até correr 5 minutos seguidos. É o de mais impacto.', tipos: ['corrida', 'esteira'] },
] as const
export type Objetivo = typeof OBJETIVOS[number]['id']
const de5 = (n: number) => Math.round(n / 5) * 5, de15 = (n: number) => Math.round(n / 15) * 15
export interface SessaoCardio { meta: number; ritmo?: [number, number] }
/** A sessão n (a partir de 0) da semana. A última semana antes do fim do primeiro bloco é mais leve nos planos de 8. */
export function sessaoDe(p: Pick<PlanoCardio, 'obj' | 'semanas' | 'vezes'>, semana: number, n = 0): SessaoCardio {
  const k = (semana - 1) / (p.semanas - 1), leve = p.semanas === 8 && semana === 5, alivio = leve ? 5 : 0
  if (p.obj === 'folego') return { meta: de5(15 + k * 20) + (n === p.vezes - 1 ? 5 : 0) - alivio }
  if (p.obj === 'intervalos') return { meta: de5(20 + k * 10) - alivio, ritmo: [de15(30 + k * 60), de15(120 - k * 30)] }
  return { meta: de5(20 + k * 10) - alivio, ritmo: [k === 0 ? 30 : de15(30 + k * k * 270), de15(120 - k * 60)] }
}
/** O plano anda pelo que foi feito, não pelo calendário: semana perdida não conta como falta. */
export function ondeEsta(p: PlanoCardio, xs: Cardio[]) {
  const feitas = xs.filter(c => c.plano === p.id).length, total = p.semanas * p.vezes, acabou = feitas >= total, i = Math.min(feitas, total - 1), semana = Math.floor(i / p.vezes) + 1, n = i % p.vezes
  return { feitas, total, acabou, semana, n, sessao: sessaoDe(p, semana, n) }
}
const tempo = (s: number) => s % 60 ? s > 60 ? `${Math.floor(s / 60)} min e ${s % 60} s` : `${s} s` : `${s / 60} min`
export const contaSessao = (s: SessaoCardio, obj: string) => `${s.meta} min${s.ritmo ? `: ${tempo(s.ritmo[0])} ${obj === 'correr' ? 'correndo' : 'forte'} e ${tempo(s.ritmo[1])} ${obj === 'correr' ? 'caminhando' : 'leve'}, repetindo` : ', ritmo de conversa'}`

// ---------- distância pelo GPS ----------
export interface Ponto { lat: number; lon: number; prec: number; quando: number }
const rad = (g: number) => g * Math.PI / 180
export function metrosEntre(a: Pick<Ponto, 'lat' | 'lon'>, b: Pick<Ponto, 'lat' | 'lon'>) {
  const x = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2
  return 2 * 6371000 * Math.asin(Math.min(1, Math.sqrt(x)))
}
/** Quanto somar com a leitura nova. Leitura imprecisa, tremida parada e salto impossível não contam; o ponto de partida só muda quando a leitura vale. */
export function somaGps(antes: Ponto | null, p: Ponto): { ponto: Ponto | null; m: number } {
  if (p.prec > 25) return { ponto: antes, m: 0 }
  if (!antes) return { ponto: p, m: 0 }
  const m = metrosEntre(antes, p), s = (p.quando - antes.quando) / 1000
  if (s <= 0 || m < Math.max(6, p.prec * .6)) return { ponto: antes, m: 0 }
  return m / s > 18 ? { ponto: p, m: 0 } : { ponto: p, m }
}
