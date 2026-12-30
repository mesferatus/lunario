import type { Cardio, CardioAberto } from './tipos'
import { mais, segunda } from './datas'

export interface TipoCardio { id: string; nome: string; dica: string; /** como a distância vira ritmo */ conta?: 'kmh' | 'pace' }
export const TIPOS: TipoCardio[] = [
  { id: 'bicicleta', nome: 'Bicicleta', dica: 'Sentada e quase sem impacto. Banco na altura do quadril.', conta: 'kmh' },
  { id: 'eliptico', nome: 'Elíptico', dica: 'O pé não sai do pedal, então o impacto é baixo.', conta: 'kmh' },
  { id: 'esteira', nome: 'Esteira', dica: 'Caminhar com um pouco de inclinação cansa mais sem precisar correr.', conta: 'pace' },
  { id: 'caminhada', nome: 'Caminhada', dica: 'Na rua ou no parque, com um tênis firme.', conta: 'pace' },
  { id: 'corrida', nome: 'Corrida', dica: 'É a de mais impacto. Alterne com caminhada no começo.', conta: 'pace' },
  { id: 'natacao', nome: 'Natação', dica: 'Trabalha o corpo todo sem peso nas articulações.' },
  { id: 'remo', nome: 'Remo', dica: 'Empurre com as pernas primeiro, depois puxe.', conta: 'kmh' },
  { id: 'escada', nome: 'Escada', dica: 'Pé inteiro no degrau e pouco apoio nas mãos.' },
  { id: 'danca', nome: 'Dança', dica: 'Vale aula, vídeo ou a sala de casa.' },
  { id: 'outro', nome: 'Outro', dica: 'Qualquer movimento que acelere a respiração.' },
]
export const tipoDe = (id: string) => TIPOS.find(t => t.id === id) ?? TIPOS.at(-1)!
/** o teste da fala: não precisa de aparelho nenhum */
export const ESFORCO = ['Bem leve', 'Leve', 'Moderado', 'Forte', 'No limite'], FALA = ['daria para cantar', 'converso à vontade', 'falo, mas em frases curtas', 'só saem palavras soltas', 'não dá para falar']

export const corridoDe = (c: CardioAberto, agora = Date.now()) => Math.max(0, Math.floor(c.corrido + (c.desde ? (agora - c.desde) / 1000 : 0)))
export const pausar = (c: CardioAberto, agora = Date.now()) => { c.corrido = corridoDe(c, agora); delete c.desde }
/** em que parte do intervalado está e quanto falta para trocar; começa pelo leve, para aquecer */
export function parteDoRitmo(ritmo: [number, number], seg: number) {
  const [forte, leve] = ritmo, k = seg % (forte + leve), eForte = k >= leve
  return { forte: eForte, falta: eForte ? forte + leve - k : leve - k, volta: Math.floor(seg / (forte + leve)) + 1 }
}
export const relogio = (s: number) => `${s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}` : Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`

/** 24,5 km/h na bicicleta, 6:30 por km a pé */
export function ritmoDe(c: Pick<Cardio, 'tipo' | 'seg' | 'km'>): string | undefined {
  const t = tipoDe(c.tipo); if (!c.km || !c.seg || !t.conta) return
  if (t.conta === 'kmh') return `${(c.km / c.seg * 3600).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km/h`
  return `${relogio(Math.round(c.seg / c.km))} por km`
}
export const minutosPorSemana = (xs: Cardio[], hoje: string, semanas = 8) => Array.from({ length: semanas }, (_, i) => { const data = mais(segunda(hoje), (i - semanas + 1) * 7); return { data, v: Math.round(xs.filter(c => segunda(c.data) === data).reduce((s, c) => s + c.seg, 0) / 60) } })

/** batimentos por minuto a partir dos toques no ritmo do pulso; usa o intervalo do meio, para um toque torto não estragar */
export function pulsoDe(toques: number[]): number | undefined {
  const v = toques.slice(-13), d = v.slice(1).map((t, i) => t - v[i]).filter(x => x > 0).sort((a, b) => a - b); if (d.length < 5) return
  const meio = d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2, bpm = Math.round(60000 / meio)
  return bpm >= 35 && bpm <= 230 ? bpm : undefined
}
/** Quanto o pulso é do máximo estimado pela idade (208 menos 70% da idade). É uma média da população: serve de guia, não de limite. */
export function faixaDoPulso(bpm: number, nasceu: number | undefined, ano: number) {
  const idade = nasceu ? ano - nasceu : 0; if (idade < 10 || idade > 100) return
  const p = Math.round(bpm / (208 - .7 * idade) * 100)
  return { p, nome: p < 57 ? 'bem leve' : p < 64 ? 'leve' : p < 77 ? 'moderado' : p < 96 ? 'forte' : 'no limite' }
}
