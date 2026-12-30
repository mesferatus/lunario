import { describe, expect, test } from 'vitest'
import { MOVIMENTOS } from '../dados/movimentos'
import { comoFazer, grupoDe, NOME_GRUPO, opcaoDe, OPCOES, opcoesPara, trocarDeVez } from '../dados/opcoes'
import { FICHAS, FICHAS4 } from '../dados/treino'
import { faixaDoPulso, minutosPorSemana, parteDoRitmo, pausar, corridoDe, pulsoDe, ritmoDe, TIPOS } from '../lib/cardio'
import { normalizar, novo } from '../lib/estado'
import { entender } from '../lib/frase'
import { comMinhaSaude, emOrdem, semSaude } from '../lib/juntar'
import { alternar, comDia, proximaData } from '../lib/pendencias'
import { responder } from '../lib/revisao'
import { colide, resumoSemana, semanaDe, semanaPadrao, tiposDeNoite } from '../lib/rotina'
import { fichasDe, proximaLetra, semanaDeTreino, todasFichas, ultimaVez } from '../lib/treino'
import type { Cardio, CardioAberto, Treino } from '../lib/tipos'

const todos = [...FICHAS, ...FICHAS4].flatMap(f => f.ex), t = (letra: string, data: string, ex: Treino['ex'] = {}): Treino => ({ id: letra + data, letra, data, fim: `${data}T20:00`, ex })
const congela = <T>(x: T): T => { if (x && typeof x === 'object') { Object.values(x).forEach(congela); Object.freeze(x) } return x }

describe('opções de exercício', () => {
  test('toda opção tem boneco, parte do corpo, dica e nome único', () => {
    for (const o of OPCOES) { expect(MOVIMENTOS[o.desenho], o.nome).toBeDefined(); expect(NOME_GRUPO[o.grupo], o.nome).toBeTruthy(); expect(o.dica.length, o.nome).toBeGreaterThan(5) }
    expect(new Set(OPCOES.map(o => o.nome)).size).toBe(OPCOES.length)
  })
  test('todo exercício das duas escalas tem pelo menos três trocas, sem ele mesmo e sem repetir', () => {
    for (const x of todos) { const xs = opcoesPara(x).map(o => o.nome); expect(xs.length, x.nome).toBeGreaterThanOrEqual(3); expect(xs, x.nome).not.toContain(x.nome); expect(new Set(xs).size, x.nome).toBe(xs.length); expect(grupoDe(x), x.nome).toBeTruthy() }
  })
  test('a contagem acompanha a troca: segundos viram repetições e voltam', () => {
    const seg = todos.find(x => x.unidade)!, rep = opcoesPara(seg).find(o => !o.unidade)!, y = comoFazer(seg, rep.nome)
    expect(y.unidade).toBeUndefined(); expect(y.max).toBeLessThanOrEqual(30); expect(y.min).toBeLessThanOrEqual(y.max); expect(y.id).toBe(seg.id)
    for (const x of todos) for (const o of opcoesPara(x)) { const z = comoFazer(x, o.nome); expect(z.unidade, `${x.nome} por ${o.nome}`).toBe(opcaoDe(o.nome)?.unidade); expect(z.min).toBeLessThanOrEqual(z.max) }
  })
  test('trocar de vez guarda o que saiu como alternativa e deixa o id', () => {
    const x = FICHAS[0].ex[0], o = opcoesPara(x)[1], y = trocarDeVez(x, o.nome); expect(y).toMatchObject({ id: x.id, nome: o.nome, series: x.series, alternativa: { nome: x.nome } }); expect(opcoesPara(y)[0].nome).toBe(x.nome); expect(comoFazer(x, 'Um que inventei').nome).toBe('Um que inventei')
  })
})
describe('quatro treinos por semana', () => {
  test('fichas 1 a 4, ids únicos, e cada escala com a sua fila', () => {
    const e = novo(); expect(fichasDe(e).map(f => f.letra)).toEqual(['A', 'B', 'C']); e.escala = { vezes: 4 }; expect(fichasDe(e).map(f => f.letra)).toEqual(['1', '2', '3', '4']); expect(todasFichas(e)).toHaveLength(7)
    expect(new Set(todos.map(x => x.id)).size).toBe(todos.length)
    const ts = [t('B', '2027-02-02'), t('1', '2027-02-04'), t('2', '2027-02-05')]; expect(proximaLetra(ts, '1234')).toBe('3'); expect(proximaLetra(ts)).toBe('C'); expect(proximaLetra([t('4', '2027-02-05')], '1234')).toBe('1')
  })
  test('qualquer combinação de noites de aula cabe, sem blocos por cima', () => {
    for (const n of [[], [1], [3], [5], [1, 3], [2, 4], [1, 5], [4, 5]]) for (const v of [3, 4] as const) {
      const xs = semanaPadrao(n, undefined, undefined, v); for (const a of xs) for (const b of xs) if (a !== b && a.tipo !== 'fixo' && b.tipo !== 'fixo') expect(colide(a, b), `${n} ${v}: ${a.nome} × ${b.nome}`).toBe(false)
      const treinos = xs.filter(b => b.tipo === 'treino').length; expect(treinos, `${n}`).toBeGreaterThanOrEqual(3); if (Object.values(tiposDeNoite(n)).includes('estudo')) expect(treinos, `${n} ${v}`).toBe(v)
    }
  })
  test('mudar no meio da semana não mexe nos dias que passaram', () => {
    const e = novo(); e.config.inicio = '2027-01-04'; e.prontoTreino = { roupa: '2027-01-04', academia: '2027-01-04' }; const antes = semanaDe(e, '2027-02-03'); e.escala = { vezes: 4, desde: '2027-02-05' }; const depois = semanaDe(e, '2027-02-03')
    for (const d of [1, 2, 3, 4]) expect(depois.filter(b => b.dia === d)).toEqual(antes.filter(b => b.dia === d)); expect(semanaDe(e, '2027-02-10').filter(b => b.tipo === 'treino')).toHaveLength(4)
  })
  test('movimento leve não conta como primeira semana; a carga segue o nome em outra ficha', () => {
    expect(semanaDeTreino([t('D', '2027-01-05'), t('A', '2027-02-02')], '2027-02-04')).toBe(1)
    const nome = FICHAS4[0].ex[0].nome, u = ultimaVez([t('A', '2027-02-02', { outro: { nome, series: [{ carga: 40, reps: 8, ok: true }] } })], FICHAS4[0].ex[0].id, nome); expect(u?.series[0].carga).toBe(40)
  })
})
describe('cardio', () => {
  const c = (data: string, seg: number, p: Partial<Cardio> = {}): Cardio => ({ id: data + seg, tipo: 'bicicleta', data, seg, ...p })
  test('o relógio sobrevive à pausa e ao app fechado', () => {
    const a: CardioAberto = { id: 'x', tipo: 'esteira', data: '2027-02-02', corrido: 60, desde: 1_000_000 }; expect(corridoDe(a, 1_090_000)).toBe(150); pausar(a, 1_090_000); expect(a).toMatchObject({ corrido: 150 }); expect(a.desde).toBeUndefined(); expect(corridoDe(a, 9_000_000)).toBe(150)
  })
  test('intervalado começa leve e troca na hora certa', () => {
    expect(parteDoRitmo([60, 120], 0)).toEqual({ forte: false, falta: 120, volta: 1 }); expect(parteDoRitmo([60, 120], 120)).toEqual({ forte: true, falta: 60, volta: 1 }); expect(parteDoRitmo([60, 120], 180)).toEqual({ forte: false, falta: 120, volta: 2 })
  })
  test('ritmo, minutos da semana e tipos sem repetir', () => {
    expect(ritmoDe({ tipo: 'bicicleta', seg: 1800, km: 10 })).toBe('20 km/h'); expect(ritmoDe({ tipo: 'esteira', seg: 1800, km: 5 })).toBe('6:00 por km'); expect(ritmoDe({ tipo: 'danca', seg: 1800, km: 5 })).toBeUndefined()
    const s = minutosPorSemana([c('2027-02-01', 1200), c('2027-02-07', 600), c('2027-01-31', 900)], '2027-02-03'); expect(s).toHaveLength(8); expect(s.at(-1)).toEqual({ data: '2027-02-01', v: 30 }); expect(s.at(-2)!.v).toBe(15)
    expect(new Set(TIPOS.map(x => x.id)).size).toBe(TIPOS.length); const e = novo(); e.cardio = [c('2027-02-02', 1500)]; expect(resumoSemana(e, '2027-02-03').cardio).toBe(25)
  })
  test('o pulso pelos toques aguenta um toque torto e recusa o impossível', () => {
    const ts = Array.from({ length: 10 }, (_, i) => i * 500); expect(pulsoDe(ts)).toBe(120); ts[4] += 180; expect(pulsoDe(ts)).toBe(120); expect(pulsoDe([0, 500, 1000])).toBeUndefined(); expect(pulsoDe(Array.from({ length: 10 }, (_, i) => i * 100))).toBeUndefined()
    expect(faixaDoPulso(120, undefined, 2027)).toBeUndefined(); expect(faixaDoPulso(130, 1987, 2027)).toEqual({ p: 72, nome: 'moderado' })
  })
  test('é dado de saúde: só sai do aparelho se a pessoa ligar, e não se perde ao juntar', () => {
    const e = novo(); e.cardio = [c('2027-02-02', 1500, { bpm: 120 })]; e.cardioAberto = { id: 'y', tipo: 'remo', data: '2027-02-02', corrido: 5 }; const s = semSaude(e) as unknown as Record<string, unknown>; for (const k of ['cardio', 'cardioAberto', 'metaCardio', 'corpo']) expect(k in s, k).toBe(false)
    expect(comMinhaSaude(normalizar(s), e)).toMatchObject({ cardio: e.cardio, cardioAberto: e.cardioAberto })
  })
})
describe('erros corrigidos', () => {
  test('o que chega do outro aparelho fica na ordem do tempo, sem mexer no original', () => {
    const e = novo(); e.treinos = [t('B', '2027-02-04'), t('A', '2027-02-02')]; congela(e); expect(emOrdem(e).treinos.map(x => x.letra)).toEqual(['A', 'B']); expect(e.treinos[0].letra).toBe('B')
  })
  test('todo mês no dia 31 passa por fevereiro e volta para 31', () => { const r = comDia({ cada: 1, unidade: 'mes' }, '2027-01-31'); expect(proximaData(r, '2027-01-31', '2027-01-31')).toBe('2027-02-28'); expect(proximaData(r, '2027-02-28', '2027-02-28')).toBe('2027-03-31') })
  test('a frase: "segunda via" não é dia e "2h de" é duração', () => {
    const agora = new Date('2027-02-02T10:00:00'); expect(entender('Pedir segunda via do RG', agora)).toMatchObject({ texto: 'Pedir segunda via do RG' }); expect(entender('Pedir segunda via do RG', agora).data).toBeUndefined(); expect(entender('Estudar 2h de física', agora).hora).toBeUndefined(); expect(entender('Reunião segunda 14h', agora)).toMatchObject({ data: '2027-02-08', hora: '14:00' })
  })
  test('lembrar várias vezes no mesmo dia sobe um degrau só', () => { const e = novo(); for (let i = 0; i < 4; i++) responder(e, 'x', true, '2027-02-02'); expect(e.revisao.x.passo).toBe(0); responder(e, 'x', true, e.revisao.x.vence); expect(e.revisao.x.passo).toBe(1); responder(e, 'x', false, '2027-02-03'); expect(e.revisao.x.passo).toBe(0) })
  test('desmarcar a academia tranca o treino de novo', () => {
    const e = novo(), id = e.pendencias.find(p => /academia/i.test(p.texto))?.id; if (!id) throw new Error('sem a pendência da academia'); alternar(e, id, '2027-02-02', () => 'n'); expect(e.prontoTreino.academia).toBeTruthy(); alternar(e, id, '2027-02-02', () => 'n'); expect(e.prontoTreino.academia).toBeFalsy()
  })
})
