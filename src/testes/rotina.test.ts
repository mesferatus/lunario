import { describe, expect, test } from 'vitest'
import { novo } from '../lib/estado'
import { mais, minutos } from '../lib/datas'
import { colide, diaDe, resumoSemana, semanaDe, semanaPadrao, tipoDoDia, tiposDeNoite } from '../lib/rotina'
import type { Bloco } from '../lib/tipos'

const COMBINACOES = [[], ...[1, 2, 3, 4, 5].map(d => [d]), ...[1, 2, 3, 4, 5].flatMap(a => [1, 2, 3, 4, 5].filter(b => b > a).map(b => [a, b]))]
const batem = (bs: Bloco[]) => bs.flatMap((a, i) => bs.slice(i + 1).filter(b => colide(a, b)).map(b => `${a.id} x ${b.id}`))
const conta = (bs: Bloco[], t: string) => bs.filter(b => b.tipo === t).length
const minITA = (bs: Bloco[]) => bs.filter(b => b.tipo === 'ita').reduce((s, b) => s + minutos(b.fim) - minutos(b.ini), 0)

describe('semana montada pelas noites de aula', () => {
  test('são 16 combinações de 0, 1 e 2 noites', () => expect(COMBINACOES).toHaveLength(16))
  test.each(COMBINACOES.map(c => [c]))('aulas em %j: regras e nenhum bloco por cima do outro', aulas => {
    const t = tiposDeNoite(aulas), bs = semanaPadrao(aulas), noites = [1, 2, 3, 4].map(d => t[d])
    expect(batem(bs)).toEqual([])
    for (const b of bs) expect(minutos(b.ini)).toBeLessThan(minutos(b.fim))
    expect(Object.values(t).filter(x => x === 'aula')).toHaveLength(aulas.length)
    for (const d of aulas) expect(bs.filter(b => b.dia === d && ['ita', 'treino', 'facul'].includes(b.tipo))).toEqual([])
    if (!aulas.length) expect([1, 2, 3, 4, 5].map(d => t[d])).toEqual(['estudo', 'estudo', 'treino-folga', 'estudo', 'treino-folga'])
    else if (aulas.includes(5)) expect(noites.filter(x => x === 'treino-estudo')).toHaveLength(2)
    else { expect(t[5]).toBe('treino-folga'); expect(noites.filter(x => x === 'treino-estudo')).toHaveLength(1) }
    expect(conta(bs, 'treino')).toBe(3)
  })
  test('exemplo do pedido: segunda e quarta dão 3 treinos e 6h45 de ITA', () => {
    const t = tiposDeNoite([1, 3]), bs = semanaPadrao([1, 3])
    expect([1, 2, 3, 4, 5].map(d => t[d])).toEqual(['aula', 'treino-estudo', 'aula', 'estudo', 'treino-folga'])
    expect(minITA(bs)).toBe(6 * 60 + 45)
  })
  test('mudança feita à mão não cria sobreposição em nenhuma combinação', () => {
    const e = novo()
    e.trocas.sempre = { '2:ita': { dia: 6, ini: '15:30', fim: '17:00' }, '6:treino': { dia: 0, ini: '14:00', fim: '15:15' }, '4:facul': { cancelado: true }, '6:cuidar': { dia: 6, ini: '15:00', fim: '16:30' } }
    for (const c of COMBINACOES) { e.config.noites = c; expect(batem(semanaDe(e, '2027-02-01'))).toEqual([]) }
  })
  test('o treino só abre com os dois itens marcados e a partir da segunda semana', () => {
    const e = novo(); expect(conta(semanaDe(e, '2027-02-01'), 'treino')).toBe(0)
    e.prontoTreino = { roupa: '2027-01-02', academia: '2027-01-02' }
    expect(conta(semanaDe(e, '2027-01-04'), 'treino')).toBe(0); expect(conta(semanaDe(e, '2027-01-11'), 'treino')).toBe(3)
  })
  test('dia corrido guarda só o mínimo; antes do início não há rotina', () => {
    const e = novo(); e.dias['2027-02-02'] = { feitos: [], corrido: true }
    expect(diaDe(e, '2027-02-02').some(b => b.solto)).toBe(false); expect(tipoDoDia(e, '2027-02-02')).toBe('Dia corrido')
    expect(diaDe(e, mais(e.config.inicio, -1))).toEqual([])
  })
  test('resumo soma os blocos de ITA marcados', () => { const e = novo(); e.dias['2027-02-06'] = { feitos: ['6:ita'] }; expect(resumoSemana(e, '2027-02-03').ita).toBe(180) })
})
