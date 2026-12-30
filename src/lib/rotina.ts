import type { Bloco, Estado, TipoBloco, Troca } from './tipos'
import { fixosDe, TRABALHO } from '../dados/rotina'
import { diaSemana, mais, minutos, segunda } from './datas'
import { folgaEm } from './feriados'

export type Noite = 'aula' | 'treino-estudo' | 'estudo' | 'treino-folga' | 'folga'
const UTEIS = [1, 2, 3, 4]

const combina = <T,>(xs: T[], n: number): T[][] => n === 0 ? [[]] : xs.flatMap((x, i) => combina(xs.slice(i + 1), n - 1).map(r => [x, ...r]))
const distancia = (a: number, b: number) => Math.min(Math.abs(a - b), 7 - Math.abs(a - b))

/** Que tipo de noite é cada dia de segunda a sexta, a partir das noites de aula. */
export function tiposDeNoite(aulas: number[], vezes = 3): Record<number, Noite> {
  let r = tresTreinos(aulas)
  // com menos de três, sai primeiro o treino mais perto do sábado, que sempre fica
  for (let n = 3; n > vezes; n--) { const d = Object.keys(r).map(Number).filter(x => r[x].startsWith('treino')).sort((a, b) => distancia(a, 6) - distancia(b, 6) || b - a)[0]; if (d) r = { ...r, [d]: r[d] === 'treino-folga' ? 'folga' : 'estudo' } }
  for (let n = 3; n < vezes; n++) r = maisUm(r)
  return r
}
/** mais um treino entra na noite de estudo mais longe dos outros; o ITA continua nela, mais curto */
function maisUm(r: Record<number, Noite>): Record<number, Noite> {
  const ja = [6, ...Object.keys(r).map(Number).filter(d => r[d].startsWith('treino'))], perto = (d: number) => Math.min(...ja.map(j => distancia(d, j))), d = UTEIS.filter(x => r[x] === 'estudo').sort((a, b) => perto(b) - perto(a) || a - b)[0]
  return d ? { ...r, [d]: 'treino-estudo' } : r
}
function tresTreinos(aulas: number[]): Record<number, Noite> {
  const r: Record<number, Noite> = {}
  const comAula = [...new Set(aulas)].filter(d => d >= 1 && d <= 5).slice(0, 2)
  if (!comAula.length) return { 1: 'estudo', 2: 'estudo', 3: 'treino-folga', 4: 'estudo', 5: 'treino-folga' }
  for (const d of comAula) r[d] = 'aula'
  const sexta = !comAula.includes(5)
  if (sexta) r[5] = 'treino-folga'
  const livres = UTEIS.filter(d => !r[d])
  // o sábado sempre tem treino: escolhe as noites mais longe dos outros treinos
  const ja = sexta ? [5, 6] : [6]
  const nota = (ds: number[]) => {
    const ps: number[] = []
    ds.forEach((d, i) => { ja.forEach(j => ps.push(distancia(d, j))); ds.slice(i + 1).forEach(o => ps.push(distancia(d, o))) })
    return Math.min(...ps) * 100 + ps.reduce((a, b) => a + b, 0)
  }
  const treinos = combina(livres, sexta ? 1 : 2).sort((a, b) => nota(b) - nota(a))[0]
  for (const d of livres) r[d] = treinos.includes(d) ? 'treino-estudo' : 'estudo'
  return r
}

const bloco = (dia: number, slug: string, ini: string, fim: string, nome: string, tipo: TipoBloco, x: Partial<Bloco> = {}): Bloco => ({ id: `${dia}:${slug}`, dia, ini, fim, nome, tipo, ...x })
const M = { marca: true, solto: true }

const NOITES: Record<Noite, (d: number) => Bloco[]> = {
  'aula': d => [bloco(d, 'aula', '19:00', '22:40', 'Aula da faculdade', 'aula', { marca: true })],
  'treino-estudo': d => [bloco(d, 'treino', '18:30', '19:45', 'Treino', 'treino', M), bloco(d, 'ita', '20:30', '21:45', 'ITA', 'ita', M)],
  'estudo': d => [bloco(d, 'ita', '19:00', '20:30', 'ITA', 'ita', M), bloco(d, 'facul', '20:45', '21:30', 'Trabalhos da faculdade', 'facul', M)],
  'folga': d => [bloco(d, 'folga', '19:00', '22:00', 'Noite livre', 'livre')],
  'treino-folga': d => [bloco(d, 'treino', '18:30', '19:45', 'Treino', 'treino', M), bloco(d, 'folga', '19:45', '22:00', 'Noite livre', 'livre')],
}

/** A semana inteira como a regra monta, antes das mudanças feitas à mão. */
export function semanaPadrao(aulas: number[], horas = { acordar: '06:00', skincare: '22:00', dormir: '22:30' }, trabalho = TRABALHO, vezes = 3): Bloco[] {
  const tipos = tiposDeNoite(aulas, vezes), out: Bloco[] = []
  for (const d of [1, 2, 3, 4, 5]) {
    for (const f of fixosDe(trabalho)) out.push(bloco(d, f.slug, f.slug === 'manha' ? horas.acordar : f.ini, f.fim, f.nome, f.slug === 'almoco' ? 'pausa' : 'fixo'))
    out.push(...NOITES[tipos[d]](d))
    if (tipos[d] === 'aula') out.push(bloco(d, 'skincare', '23:00', '23:20', 'Skincare rápido', 'cuidado', { marca: true }), bloco(d, 'dormir', '23:20', '23:59', 'Dormir', 'pausa'))
    else out.push(bloco(d, 'skincare', horas.skincare, horas.dormir, 'Skincare e separar as coisas de amanhã', 'cuidado', { marca: true }), bloco(d, 'dormir', horas.dormir, '23:59', 'Dormir', 'pausa'))
  }
  out.push(
    bloco(6, 'ita', '09:00', '12:00', 'ITA: provas antigas', 'ita', M),
    bloco(6, 'treino', '15:00', '16:15', 'Treino', 'treino', M),
    bloco(6, 'cuidar', '16:30', '18:00', 'Autocuidado', 'cuidado', M),
    // só cabe no domingo o que não coube nas noites e no sábado
    ...(vezes > 1 + Object.values(tipos).filter(t => t.startsWith('treino')).length ? [bloco(0, 'treino', '08:30', '09:45', 'Treino', 'treino', M)] : []),
    bloco(0, 'ita', '10:00', '11:00', 'ITA: refazer erros', 'ita', M),
    bloco(0, 'estudos', '11:15', '12:45', 'Estudos', 'estudos', M),
    bloco(0, 'casa', '14:00', '17:00', 'Casa e descanso', 'casa', M),
    // com quatro treinos pode não sobrar noite de semana para os trabalhos
    ...(vezes > 3 && !Object.values(tipos).includes('estudo') ? [bloco(0, 'facul', '17:15', '18:15', 'Trabalhos da faculdade', 'facul', M)] : []),
    bloco(0, 'espirito', '19:00', '20:00', 'Tarô ou Kali', 'espirito', { ...M, opcional: true }),
    bloco(0, 'planejar', '20:00', '20:30', 'Planejar a semana', 'livre', M),
  )
  for (const d of [6, 0]) out.push(bloco(d, 'skincare', horas.skincare, horas.dormir, 'Skincare', 'cuidado', { marca: true }), bloco(d, 'dormir', horas.dormir, '23:59', 'Dormir', 'pausa'))
  return out
}

export const colide = (a: Pick<Bloco, 'dia' | 'ini' | 'fim'>, b: Pick<Bloco, 'dia' | 'ini' | 'fim'>) => a.dia === b.dia && minutos(a.ini) < minutos(b.fim) && minutos(b.ini) < minutos(a.fim)
/** horas de folga cedem lugar; o resto não se sobrepõe */
const cede = (b: Bloco) => b.id.endsWith(':folga')

/** Aplica as mudanças feitas à mão. Troca que não cabe mais (porque a semana foi remontada) volta ao lugar padrão. */
export function aplicarTrocas(blocos: Bloco[], trocas: Record<string, Troca>): Bloco[] {
  const muda = blocos.filter(b => trocas[b.id] && !trocas[b.id].cancelado)
  const parado = blocos.filter(b => !trocas[b.id])
  const feitos: Bloco[] = []
  const livre = (x: Bloco, outros: Bloco[]) => minutos(x.ini) < minutos(x.fim) && ![...parado, ...feitos, ...outros].some(o => !cede(o) && colide(o, x))
  // quem volta ao padrão ocupa o lugar antes de quem ainda vai tentar mudar
  const fila = muda.map(b => ({ b, x: { ...b, ...trocas[b.id], mudou: true } as Bloco }))
  for (let mexeu = true; mexeu;) {
    mexeu = false
    for (const f of fila) {
      const outros = fila.filter(o => o !== f).map(o => o.x)
      if (f.x !== f.b && !livre(f.x, outros)) { f.x = f.b; mexeu = true }
    }
  }
  for (const f of fila) if (livre(f.x, [])) feitos.push(f.x)
  return [...parado, ...feitos].filter(b => !cede(b) || !feitos.some(f => colide(f, b)))
}

export const noitesDe = (e: Pick<Estado, 'config' | 'noitesDaSemana'>, data: string) => e.noitesDaSemana[segunda(data)] ?? (e.config.ferias ? [] : e.config.noites)
/** quantos treinos a semana tinha neste dia */
export const vezesEm = (e: Pick<Estado, 'escala'>, data: string): number => data >= (e.escala.desde ?? '') ? e.escala.vezes : e.escala.era ?? 3
export const treinoLiberado = (e: Pick<Estado, 'prontoTreino' | 'config'>, data: string) => !!(e.prontoTreino.roupa && e.prontoTreino.academia) && data >= mais(segunda(e.config.inicio), 7)

/** Todos os blocos da semana que contém a data. */
export function semanaDe(e: Estado, data: string): Bloco[] {
  const seg = segunda(data)
  const padrao = (v: number) => semanaPadrao(noitesDe(e, data), e.config.horas, e.config.trabalho, v), v0 = vezesEm(e, seg), v1 = vezesEm(e, mais(seg, 6))
  let bs = (v0 === v1 ? padrao(v0) : [...new Set([v0, v1])].flatMap(v => padrao(v).filter(b => vezesEm(e, dataDoDia(seg, b.dia)) === v))).filter(b => b.tipo !== 'fixo' && !b.id.endsWith(':almoco') || !folgaEm(e, dataDoDia(seg, b.dia)))
  bs = aplicarTrocas(bs, { ...e.trocas.sempre, ...e.trocas.semanas[seg] })
  return bs.map(b => b.tipo === 'treino' && !treinoLiberado(e, dataDoDia(seg, b.dia)) ? { ...b, tipo: 'leve' as const, nome: 'Movimento leve ou descanso' } : b)
    .sort((a, b) => minutos(a.ini) - minutos(b.ini))
}
export const dataDoDia = (seg: string, dia: number) => mais(seg, (dia + 6) % 7)

export const CURTOS = [
  { id: 'curto:treino', nome: 'Treino de 30 min, só os 3 primeiros exercícios', tipo: 'treino' as const },
  { id: 'curto:estudo', nome: '25 min de estudo', tipo: 'ita' as const },
]
export function diaDe(e: Estado, data: string): Bloco[] {
  if (data < e.config.inicio) return []
  const bs = semanaDe(e, data).filter(b => b.dia === diaSemana(data))
  return e.dias[data]?.corrido ? bs.filter(b => !b.solto) : bs
}

export const NOME_NOITE: Record<Noite, string> = { 'aula': 'Noite de aula', 'treino-estudo': 'Treino e estudo', 'estudo': 'Noite de estudo', 'treino-folga': 'Treino e folga', 'folga': 'Noite livre' }
export function tipoDoDia(e: Estado, data: string) {
  if (data < e.config.inicio) return 'Antes do começo'
  if (e.dias[data]?.corrido) return 'Dia corrido'
  const d = diaSemana(data)
  const folga = folgaEm(e, data); if (folga && d > 0 && d < 6) return folga
  if (d === 6) return 'Sábado de provas'
  if (d === 0) return 'Domingo de respiro'
  return NOME_NOITE[tiposDeNoite(noitesDe(e, data), vezesEm(e, data))[d]]
}

/** minutos de ITA de um dia: os blocos marcados ou o relógio, o que for maior */
export function itaDoDia(e: Estado, dia: string, bs = semanaDe(e, dia)) {
  const feitos = e.dias[dia]?.feitos ?? []
  const porBloco = bs.filter(b => b.tipo === 'ita' && b.dia === diaSemana(dia) && feitos.includes(b.id)).reduce((s, b) => s + minutos(b.fim) - minutos(b.ini), 0) + (feitos.includes('curto:estudo') ? 25 : 0)
  return Math.max(porBloco, e.tempo.filter(t => t.data === dia && t.area === 'ita').reduce((s, t) => s + t.min, 0))
}
/** minutos de ITA, por semana, já marcados */
export function resumoSemana(e: Estado, data: string) {
  const seg = segunda(data), bs = semanaDe(e, data)
  let ita = 0, topicos = 0
  for (let i = 0; i < 7; i++) ita += itaDoDia(e, mais(seg, i), bs)
  for (const [k, d] of Object.entries(e.checks)) if (k.startsWith('topico:') && segunda(d) === seg) topicos++
  return { ita, topicos, treinos: e.treinos.filter(t => t.fim && segunda(t.data) === seg).length, cardio: Math.round(e.cardio.filter(c => segunda(c.data) === seg).reduce((s, c) => s + c.seg, 0) / 60) }
}
