import { describe, expect, it } from 'vitest'
import { aquecer, bateu, proximaCarga, recordes, umaVez } from '../lib/forca'
import { contaSessao, metrosEntre, OBJETIVOS, ondeEsta, sessaoDe, SINAIS, somaGps, sugestaoPara } from '../lib/plano'
import { novo } from '../lib/estado'
import { comMinhaSaude, semSaude } from '../lib/juntar'
import { colide, semanaDe, semanaPadrao } from '../lib/rotina'
import { fichasDe, montar, proximaLetra, todasFichas } from '../lib/treino'
import { MOVIMENTOS } from '../dados/movimentos'
import { minutosDaRotina, passosDe, ROTINAS } from '../dados/alongamentos'
import type { PlanoCardio, Treino } from '../lib/tipos'

const x = { min: 8, max: 12 }, tr = (data: string, carga: number, reps: number, sobra?: number): Treino => ({ id: data, letra: 'A', data, fim: `${data}T20:00`, ex: { e: { nome: 'Remada', series: [{ carga, reps, ok: true, ...(sobra === undefined ? {} : { sobra }) }] } } })
describe('força e carga', () => {
  it('estima a força e ignora séries longas demais', () => { expect(umaVez({ carga: 30, reps: 10 })).toBe(40); expect(umaVez({ carga: 30, reps: 1 })).toBe(30); expect(umaVez({ carga: 30, reps: 20 })).toBe(0); expect(umaVez({ reps: 5 })).toBe(0) })
  it('guarda a maior carga e a melhor força, com o dia', () => {
    const r = recordes([tr('2027-01-01', 30, 10), tr('2027-01-08', 32, 6), tr('2027-01-15', 32, 5)])[0]
    expect(r.carga).toEqual({ kg: 32, reps: 6, data: '2027-01-08' }); expect(r.forca).toEqual({ kg: 40, data: '2027-01-01' })
  })
  it('avisa recorde só quando passa do que já foi feito', () => {
    const ts = [tr('2027-01-01', 30, 10)]
    expect(bateu([], 'Remada', { carga: 30, reps: 10, ok: true })).toBeNull(); expect(bateu(ts, 'Remada', { carga: 32, reps: 3, ok: true })).toBe('carga'); expect(bateu(ts, 'Remada', { carga: 30, reps: 12, ok: true })).toBe('forca')
    expect(bateu(ts, 'Remada', { carga: 30, reps: 10, ok: true })).toBeNull(); expect(bateu(ts, 'Remada', { carga: 32, reps: 3, ok: true }, [{ carga: 32, reps: 3, ok: true }])).toBeNull()
  })
  it('sugere a próxima carga pelo que a última mostrou', () => {
    expect(proximaCarga(x, { carga: 40, reps: 12, sobra: 4 })).toMatchObject({ kg: 42.5, jeito: 'sobe' }); expect(proximaCarga(x, { carga: 40, reps: 12, sobra: 4 }, true)).toMatchObject({ kg: 40, jeito: 'fica' })
    expect(proximaCarga(x, { carga: 40, reps: 6 })).toMatchObject({ kg: 37.5, jeito: 'desce' }); expect(proximaCarga(x, { carga: 40, reps: 9, sobra: 0 })?.jeito).toBe('desce'); expect(proximaCarga(x, { carga: 1, reps: 3 })).toMatchObject({ kg: 1, jeito: 'fica' })
    expect(proximaCarga(x, { reps: 10 })).toBeNull()
  })
  it('aquece com cargas que crescem e ficam abaixo da do dia', () => {
    expect(aquecer(60)).toEqual([{ kg: 25, reps: 10 }, { kg: 35, reps: 6 }, { kg: 47.5, reps: 3 }]); expect(aquecer(undefined)).toEqual([]); expect(aquecer(8)).toEqual([{ kg: 4, reps: 10 }])
    for (let k = 4; k < 200; k++) { const a = aquecer(k); expect(a.every((s, i) => s.kg < k && s.kg > (a[i - 1]?.kg ?? 0)), `${k}`).toBe(true) }
  })
})
describe('plano da pessoa', () => {
  const com = (dias: number) => { const e = novo(); e.escala = { vezes: dias, minha: true }; sugestaoPara(dias).forEach((f, i) => { e.planoMeu.push({ id: SINAIS[i], nome: f.nome }); e.minhasFichas[SINAIS[i]] = f.ex }); return e }
  it('de 1 a 6 dias, as fichas giram na ordem', () => {
    for (let n = 1; n <= 6; n++) { const e = com(n), fs = fichasDe(e), ls = fs.map(f => f.letra).join(''); expect(fs).toHaveLength(n); expect(ls).toHaveLength(n); expect(proximaLetra([], ls)).toBe('Ⅰ'); expect(proximaLetra([{ ...tr('2027-01-05', 1, 1), letra: SINAIS[n - 1] }], ls)).toBe('Ⅰ'); expect(Object.keys(montar('Ⅰ', 3, '2027-01-05', 'z', false, fs).ex).length).toBeGreaterThan(3) }
    expect(todasFichas(com(2)).map(f => f.letra).join('')).toBe('ABC1234ⅠⅡ')
  })
  it('a semana recebe o número certo de treinos, sem sobrepor nada', () => {
    for (const aulas of [[], [1], [1, 3], [2, 5]]) for (let n = 1; n <= 6; n++) { const bs = semanaPadrao(aulas, undefined, undefined, n), cabe = Math.min(n, 7 - aulas.length); expect(bs.filter(b => b.tipo === 'treino').length, `${aulas} ${n}`).toBe(cabe); for (const a of bs) for (const b of bs) if (a !== b && a.tipo !== 'fixo' && b.tipo !== 'fixo') expect(colide(a, b), `${aulas} ${n}: ${a.id} ${b.id}`).toBe(false) }
  })
  it('trocar no meio da semana não muda os dias passados', () => {
    const e = novo(); e.prontoTreino = { roupa: 'x', academia: 'x' }; e.escala = { vezes: 4, desde: '2027-01-18' }; const antes = semanaDe(e, '2027-01-25').filter(b => b.tipo === 'treino' && b.dia > 0 && b.dia < 4).map(b => b.dia)
    e.escala = { vezes: 1, era: 4, desde: '2027-01-28' }; const bs = semanaDe(e, '2027-01-25').filter(b => b.tipo === 'treino').map(b => b.dia); expect(bs.filter(d => d > 0 && d < 4)).toEqual(antes); expect(bs.filter(d => d >= 4 || d === 0)).toEqual([6])
  })
})
describe('plano de cardio e GPS', () => {
  it('cresce do começo ao fim, em todos os objetivos', () => {
    for (const o of OBJETIVOS) for (const semanas of [4, 6, 8]) for (const vezes of [2, 3, 4]) { const p = { obj: o.id, semanas, vezes }, a = sessaoDe(p, 1), z = sessaoDe(p, semanas); expect(z.meta).toBeGreaterThan(a.meta); if (a.ritmo) expect(z.ritmo![0]).toBeGreaterThan(a.ritmo[0]); for (let s = 1; s <= semanas; s++) for (let n = 0; n < vezes; n++) { const x = sessaoDe(p, s, n); expect(x.meta).toBeGreaterThanOrEqual(10); expect(x.meta).toBeLessThanOrEqual(45); expect(contaSessao(x, o.id)).not.toMatch(/NaN|undefined/) } }
  })
  it('anda pelo que foi feito e termina', () => {
    const p: PlanoCardio = { id: 'p', obj: 'folego', semanas: 4, vezes: 2, tipo: 'bicicleta', desde: '2027-01-04' }, c = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `${i}`, tipo: 'bicicleta', data: '2027-01-05', seg: 900, plano: 'p' }))
    expect(ondeEsta(p, [])).toMatchObject({ semana: 1, n: 0, acabou: false }); expect(ondeEsta(p, c(3))).toMatchObject({ semana: 2, n: 1 }); expect(ondeEsta(p, c(8))).toMatchObject({ acabou: true, feitas: 8 })
    const e = novo(); e.planoCardio = p; expect(semSaude(e).planoCardio).toBeUndefined(); expect(comMinhaSaude(semSaude(e), e).planoCardio).toEqual(p)
  })
  it('o GPS soma o caminho e despreza tremida, sinal ruim e salto', () => {
    const pt = (lat: number, s: number, prec = 5) => ({ lat, lon: -46, prec, quando: s * 1000 }), grau = 1 / 111195
    expect(metrosEntre(pt(0, 0), pt(100 * grau, 0))).toBeCloseTo(100, 0)
    let a = somaGps(null, pt(0, 0)); a = somaGps(a.ponto, pt(20 * grau, 10)); expect(a.m).toBeCloseTo(20, 0)
    expect(somaGps(a.ponto, pt(22 * grau, 12)).m).toBe(0); expect(somaGps(a.ponto, pt(80 * grau, 20, 60)).m).toBe(0); expect(somaGps(a.ponto, pt(900 * grau, 12)).m).toBe(0)
  })
})
it('todo alongamento tem boneco e tempo', () => { for (const r of ROTINAS) { for (const i of r.itens) expect(MOVIMENTOS[i.desenho], i.desenho).toBeTruthy(); expect(passosDe(r).length).toBeGreaterThan(3); expect(minutosDaRotina(r)).toBeLessThan(9) } })
