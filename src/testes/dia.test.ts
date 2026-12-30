import { describe, expect, it } from 'vitest'
import { oQueCabe, tempoLivre } from '../lib/cabe'
import { arrumarFala } from '../lib/ditar'
import { entender } from '../lib/frase'
import { novo } from '../lib/estado'
import { MODELOS } from '../dados/listas'
import { partir, partirDigitado } from '../telas/Listas'
import { diaDe } from '../lib/rotina'
import { minutos } from '../lib/datas'

const T = '2027-02-02', com = () => { const e = novo(); e.config.inicio = '2027-01-04'; return e }
describe('fala', () => {
  it('escreve hora e data do jeito que o app entende', () => {
    expect(arrumarFala('ligar para a clínica sexta às 14 horas')).toBe('ligar para a clínica sexta às 14h'); expect(arrumarFala('reunião às 9 horas e 30 minutos')).toBe('reunião às 9h30'); expect(arrumarFala('às 8 horas e meia')).toBe('às 8h30'); expect(arrumarFala('almoço ao meio-dia e meia')).toBe('almoço às 12h30')
    expect(arrumarFala('prova dia 5 de março')).toBe('prova 5/03'); expect(arrumarFala('estudar 2 horas de matemática')).toBe('estudar 2 horas de matemática')
    expect(entender(arrumarFala('dentista dia 5 de março às 14 horas e 30'), new Date('2027-02-02T10:00'))).toMatchObject({ texto: 'dentista', data: '2027-03-05', hora: '14:30' })
  })
})
describe('listas', () => {
  it('separa os itens ditos e respeita os digitados', () => { expect(partir('arroz, feijão e leite')).toEqual(['Arroz', 'Feijão', 'Leite']); expect(partirDigitado('Escova e pasta')).toEqual(['Escova e pasta']); expect(partirDigitado('pão, café')).toEqual(['Pão', 'Café']); expect(partir(' , ')).toEqual([]) })
  it('as prontas não repetem item', () => { for (const m of MODELOS) expect(new Set(m.itens).size, m.nome).toBe(m.itens.length) })
})
describe('cabe agora', () => {
  it('conta até o próximo compromisso e some no trabalho', () => {
    const e = com(), bs = diaDe(e, T), fixo = bs.find(b => b.tipo === 'fixo' && minutos(b.ini) > 6 * 60)!; expect(tempoLivre(e, T, minutos(fixo.ini) + 5)).toBe(0); expect(tempoLivre(e, T, 3 * 60)).toBe(0)
    const n = bs.find(b => b.tipo === 'ita')!, antes = tempoLivre(e, T, minutos(n.ini)); expect(antes).toBe(0)
    e.dias[T] = { feitos: bs.map(b => b.id) }; expect(tempoLivre(e, T, 19 * 60)).toBeGreaterThan(60); e.pendencias.push({ id: 'z', texto: 'Dentista', data: T, hora: '19:20' }); expect(tempoLivre(e, T, 19 * 60)).toBe(20)
  })
  it('nunca passa de três nem do tempo que há', () => { const e = com(); e.pendencias.push({ id: 'a', texto: 'Comprar caderno' }); for (const m of [3, 5, 15, 30, 60]) { const xs = oQueCabe(e, T, m); expect(xs.length).toBeLessThanOrEqual(3); expect(xs.length).toBeGreaterThan(0); expect(xs.every(x => x.min <= m)).toBe(true) } expect(oQueCabe(e, T, 60)[0].id).toBe('topico') })
})
