import { describe, expect, test } from 'vitest'
import { fazer } from '../lib/cuidados'
import { ITA, replanejar } from '../lib/conteudo'
import { diaSemana } from '../lib/datas'
import { novo } from '../lib/estado'
import { alternar } from '../lib/pendencias'
import { acertos } from '../lib/simulado'
import { TIRAGENS } from '../dados/taro'
import type { Cuidado } from '../lib/tipos'

describe('simulado', () => {
  test('só corrige o que tem gabarito, e em branco conta como erro', () => {
    expect(acertos({ marcou: ['A', 'B', '', 'D'], gabarito: ['A', 'C', 'E'] })).toEqual({ corrigidas: 3, certas: 1, erradas: [1, 2] })
  })
})
describe('replanejar', () => {
  test('todo módulo que falta cai numa segunda, em ordem, antes da prova', () => {
    const e = novo(), r = replanejar(e, '2027-10-20', '2027-02-03'), ds = ITA.modulos.filter(m => r[m.id]).map(m => r[m.id])
    expect(ds).toHaveLength(ITA.modulos.filter(m => m.data).length)
    expect(ds).toEqual([...ds].sort()); expect(ds[0]).toBe('2027-02-01'); expect(ds.at(-1)! < '2027-10-06').toBe(true)
    expect(ds.every(d => diaSemana(d) === 1)).toBe(true)
  })
  test('prova muito perto junta tudo em vez de passar da data', () => {
    expect(new Set(Object.values(replanejar(novo(), '2027-02-10', '2027-02-03')))).toEqual(new Set(['2027-02-01']))
  })
})
describe('cuidados', () => {
  test('fazer guarda o histórico e limpa o horário que já chegou', () => {
    const c: Cuidado = { id: 'x', nome: 'X', cada: 10, unidade: 'dias', grupo: 'casa', ultima: '2027-01-01', marcado: { data: '2027-01-12' } }
    fazer(c, '2027-01-12'); fazer(c, '2027-01-12')
    expect(c).toMatchObject({ ultima: '2027-01-12', historico: ['2027-01-01', '2027-01-12'] }); expect(c.marcado).toBeUndefined()
    c.marcado = { data: '2027-03-01' }; fazer(c, '2027-01-20'); expect(c.marcado).toEqual({ data: '2027-03-01' })
  })
})
describe('metas', () => {
  test('concluir a pendência conclui o passo, e desfazer reabre', () => {
    const e = novo(), m = e.metas[0], p = m.passos[0]
    e.pendencias.push({ id: 'z', texto: p.t, data: '2027-02-01', passo: `${m.id}:${p.id}` })
    alternar(e, 'z', '2027-02-01', () => 'n'); expect(p.feito).toBe('2027-02-01')
    alternar(e, 'z', '2027-02-01', () => 'n'); expect(p.feito).toBeUndefined()
  })
})
test('cada tiragem tem casas com nomes diferentes', () => { for (const t of TIRAGENS) expect(new Set(t.casas).size).toBe(t.casas.length) })
