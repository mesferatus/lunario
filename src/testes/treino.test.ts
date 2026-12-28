import { describe, expect, test } from 'vitest'
import { FICHAS, PREPARO } from '../dados/treino'
import { MOVIMENTOS } from '../dados/movimentos'
import { corpo, T } from '../lib/boneco'
import { deveSubir, ehLeve, faixaMeta, fichasDe, gluteoPorSemana, marcos, montar, proximaLetra, rapidoDemais, semanaDeTreino, seriesDe, tendencia, ultimaVez } from '../lib/treino'
import { proximaRevisao, paraHoje } from '../lib/revisao'
import { proximaVez } from '../lib/cuidados'
import type { Treino } from '../lib/tipos'

const x = FICHAS[0].ex[0], t = (letra: string, data: string, series = [{ carga: 10, reps: 10, ok: true }]): Treino => ({ id: letra + data, letra, data, fim: data, ex: { [x.id]: { nome: x.nome, series } } })
describe('treino', () => {
  test('todo exercício, alternativa e preparo tem boneco', () => { for (const d of [...FICHAS.flatMap(f => f.ex.flatMap(e => [e.desenho, e.alternativa.desenho])), ...PREPARO.map(p => p.desenho)]) expect(MOVIMENTOS[d], d).toBeDefined() })
  test('o corpo dos bonecos nunca estica nem some do quadro', () => {
    for (const [n, m] of Object.entries(MOVIMENTOS)) for (const p of m.poses ?? []) {
      const c = corpo(p); for (const k of ['perna', 'perna2', 'braco', 'braco2'] as const) { const q = c[k]; expect(Math.hypot(q.meio[0] - q.ini[0], q.meio[1] - q.ini[1]), n).toBeCloseTo(k.startsWith('p') ? T.coxa : T.braco, 3); for (const [a, b] of [q.meio, q.fim]) { expect(a, `${n} ${k}`).toBeGreaterThan(0); expect(a, `${n} ${k}`).toBeLessThan(240); expect(b, `${n} ${k}`).toBeLessThan(172); expect(b, `${n} ${k}`).toBeGreaterThan(0) } }
    }
  })
  test('A, B, C seguem o último feito; o D não conta', () => { expect(proximaLetra([])).toBe('A'); expect(proximaLetra([t('A', '2027-01-12'), t('D', '2027-01-13')])).toBe('B'); expect(proximaLetra([t('C', '2027-01-12')])).toBe('A') })
  test('semanas 1 e 2 com 2 séries; a 8 é leve', () => { const ts = [t('A', '2027-01-12')]; expect(semanaDeTreino(ts, '2027-01-18')).toBe(2); expect(seriesDe(x, 2)).toBe(2); expect(seriesDe(x, 3)).toBe(4); expect(ehLeve(8)).toBe(true); expect(seriesDe(x, 8)).toBe(2) })
  test('no limite espera, com muita força sobrando sobe antes do topo', () => { const s = (reps: number, sobra: number) => Array.from({ length: 4 }, () => ({ reps, sobra, ok: true })); expect(deveSubir(x, s(10, 0))).toBe(false); expect(deveSubir(x, s(8, 4))).toBe(true); expect(deveSubir(x, s(8, 2))).toBe(false) })
  test('conta só as séries feitas de glúteo, por semana, e aceita ficha mudada', () => {
    const meu = { ...x, id: 'meu-1', nome: 'Sumô' }, e = { treinos: [t('A', '2027-01-12'), { ...t('B', '2027-01-19'), ex: { 'meu-1': { nome: 'Sumô', series: [{ ok: true }, { ok: true }, {}] }, y: { nome: 'Remada baixa', series: [{ ok: true }] } } }], minhasFichas: { A: [meu] } }
    expect(gluteoPorSemana(e, '2027-01-20', 2).map(s => s.v)).toEqual([1, 2]); expect(fichasDe(e)[0].ex).toEqual([meu]); expect(Object.keys(montar('A', 3, '2027-02-01', 'z', false, fichasDe(e)).ex)).toEqual(['meu-1'])
  })
  test('versão curta tem 3 exercícios', () => expect(Object.keys(montar('B', 3, '2027-02-01', 'z', true).ex)).toHaveLength(3))
  test('sugere subir só com tudo no topo', () => { const s = (r: number) => Array.from({ length: 4 }, () => ({ reps: r, ok: true })); expect(deveSubir(x, s(10))).toBe(true); expect(deveSubir(x, s(9))).toBe(false); expect(ultimaVez([t('A', '2027-01-12')], x.id, 'outro nome')).toBeUndefined() })
  test('marcos, faixa e ritmo com números inventados', () => {
    expect(marcos(100, 80)).toEqual([95, 90, 85, 80]); expect(marcos(80, 100)).toEqual([]); expect(faixaMeta(90, 82)).toEqual({ min: 10, max: 16 })
    const cai = (k: number) => [0, 1, 2, 3, 4, 5, 6].map(i => ({ data: `2027-0${1 + Math.floor(i / 4)}-${String(1 + (i % 4) * 7).padStart(2, '0')}`, kg: 100 - i * k })); expect(rapidoDemais(cai(2))).toBe(true); expect(rapidoDemais(cai(.5))).toBe(false); expect(tendencia(cai(1))).toHaveLength(7)
  })
})
test('revisão em 1, 3, 7, 16 e 35 dias; errou volta para 1; até 15 por dia', () => {
  let r: { passo: number; vence: string } | undefined; const dias: string[] = []
  for (let i = 0; i < 6; i++) { r = proximaRevisao(r, true, '2027-01-01'); dias.push(r.vence) }
  expect(dias).toEqual(['2027-01-02', '2027-01-04', '2027-01-08', '2027-01-17', '2027-02-05', '2027-02-05']); expect(proximaRevisao(r, false, '2027-01-01').vence).toBe('2027-01-02')
  const revisao = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`c${i}`, { passo: 0, vence: '2027-01-01' }])); expect(paraHoje({ revisao, revistos: {} }, '2027-01-02')).toHaveLength(15); expect(paraHoje({ revisao, revistos: { '2027-01-02': 15 } }, '2027-01-02')).toHaveLength(0)
})
test('cuidado conta da última vez e espera o fim de semana quando precisa', () => { const c = { id: 'c', nome: 'c', cada: 3, unidade: 'meses' as const, grupo: 'corpo' as const, ultima: '2027-01-31' }; expect(proximaVez(c)).toBe('2027-04-30'); expect(proximaVez({ ...c, fds: true })).toBe('2027-05-01'); expect(proximaVez({ ...c, ultima: undefined })).toBeUndefined() })
