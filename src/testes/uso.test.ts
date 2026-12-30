import { beforeEach, describe, expect, test, vi } from 'vitest'

vi.mock('../lib/idb', () => ({ guardar: async () => {}, pegar: async () => undefined }))
import { casas, marcados } from '../lib/calendario'
import { iso } from '../lib/datas'
import { desfazer, esquecerPassos, estado, mudar, novo, refazer, trocarTudo } from '../lib/estado'
import { entender } from '../lib/frase'
import { largar, levar } from '../lib/pendencias'
import type { Pendencia } from '../lib/tipos'

const nome = (n: string) => mudar(e => { e.config.nome = n })
beforeEach(async () => { vi.useFakeTimers(); vi.setSystemTime(new Date('2027-02-02T18:40:00')); await trocarTudo(novo()) })

test('desfazer e refazer andam um passo por vez, e letras em seguida valem um passo só', () => {
  nome('A'); vi.advanceTimersByTime(1000); nome('B'); vi.advanceTimersByTime(100); nome('Bi'); vi.advanceTimersByTime(100); nome('Bia')
  desfazer(); expect(estado().config.nome).toBe('A'); refazer(); expect(estado().config.nome).toBe('Bia')
  desfazer(); desfazer(); expect(estado().config.nome).toBeUndefined(); expect(desfazer()).toBe(false)
})
test('mudar depois de desfazer apaga o refazer, e o passo esquecido não volta', () => {
  nome('A'); desfazer(); vi.advanceTimersByTime(1000); nome('C'); expect(refazer()).toBe(false)
  esquecerPassos(); expect(desfazer()).toBe(false); expect(estado().config.nome).toBe('C')
})
test('o mês começa na segunda e fecha semanas inteiras', () => {
  for (let m = 0; m < 12; m++) { const c = casas(2027, m); expect(c.length % 7).toBe(0); expect(c[0].getDay()).toBe(1); expect(c.filter(d => d.getMonth() === m)).toHaveLength(new Date(2027, m + 1, 0).getDate()) }
  expect(iso(casas(2027, 7)[0])).toBe('2027-07-26')
})
test('o calendário mostra o que tem data e repete a pendência toda semana', () => {
  const e = novo(); e.pendencias = [{ id: 'p', texto: 'Regar', data: '2027-02-02', hora: '20:00', repete: { cada: 1, unidade: 'semana', dias: [2] } }, { id: 'q', texto: 'Largada', data: '2027-02-03', largada: '2027-02-03' }, { id: 's', texto: 'Sem data' }] as never
  expect(marcados(e, '2027-02-01', '2027-02-28').filter(m => m.tipo === 'pendencia').map(m => m.data)).toEqual(['2027-02-02', '2027-02-09', '2027-02-16', '2027-02-23'])
})
test('a hora sozinha fica no dia escolhido, e o dia escrito na frase ganha dele', () => {
  const h = new Date('2027-02-02T18:40:00')
  expect(entender('Buscar o livro 9h', h, '2027-02-18')).toMatchObject({ texto: 'Buscar o livro', data: '2027-02-18', hora: '09:00' })
  expect(entender('Buscar o livro sexta 9h', h, '2027-02-18').data).toBe('2027-02-05'); expect(entender('Regar toda terça', h, '2027-02-18').data).toBe('2027-02-23')
})
describe('o que repete não se perde', () => {
  test('pular uma vez marca a próxima; sem repetição, sai da lista', () => {
    const p: Pendencia = { id: 'a', texto: 'pagar', data: '2027-01-31', repete: { cada: 1, unidade: 'mes' } }; largar(p, '2027-02-02'); expect([p.data, p.largada]).toEqual(['2027-02-28', undefined]); largar(p, '2027-03-01'); expect(p.data).toBe('2027-03-31')
    const q: Pendencia = { id: 'b', texto: 'ligar', data: '2027-01-31' }; largar(q, '2027-02-02'); expect(q.largada).toBe('2027-02-02')
  })
  test('reagendar não muda o dia combinado', () => { const p: Pendencia = { id: 'a', texto: 'pagar', data: '2027-01-31', repete: { cada: 1, unidade: 'mes' } }; levar(p, '2027-02-02'); expect([p.data, p.repete!.diaMes]).toEqual(['2027-02-02', 31]) })
})
