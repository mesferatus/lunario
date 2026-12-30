import { describe, expect, it } from 'vitest'
import { achados, avisosDoBem, beber, dosesDo, gastosDo, horasDaAgua, litros, mesMais, porCategoria, proteina, serie, soma, tomar } from '../lib/bem'
import { mais } from '../lib/datas'
import { achaPaginas, trechoDe } from '../lib/diario'
import { normalizar, novo } from '../lib/estado'
import { comMinhaSaude, fotosDe, semSaude } from '../lib/juntar'
import { resumoMes } from '../lib/relatorio'
import { lerGasto } from '../telas/Gastos'
import type { Gasto } from '../lib/tipos'

const H = '2027-02-02', agora = new Date('2027-02-02T10:00:00')
describe('água e remédios', () => {
  it('soma, tira e não passa de zero', () => { const e = novo(); beber(e, H, 250); beber(e, H, 250); expect(e.bem.agua[H]).toBe(500); beber(e, H, -900); expect(e.bem.agua).toEqual({}); expect(litros(1250)).toBe('1,25 L'); expect(litros(250)).toBe('250 ml') })
  it('doses do dia respeitam dias da semana, começo e fim', () => {
    const e = novo(); e.bem.remedios = [{ id: 'a', nome: 'A', horas: ['20:00', '08:00'], desde: '2027-02-01', ate: '2027-02-03' }, { id: 'b', nome: 'B', horas: ['12:00'], dias: [3], desde: '2027-01-01' }]
    expect(dosesDo(e.bem, H).map(d => d.hora)).toEqual(['08:00', '20:00']); expect(dosesDo(e.bem, '2027-02-03').map(d => d.r.id)).toEqual(['a', 'b', 'a']); expect(dosesDo(e.bem, '2027-02-04')).toEqual([])
    tomar(e, H, 'a 08:00', '08:10'); expect(dosesDo(e.bem, H)[0].tomou).toBe('08:10'); tomar(e, H, 'a 08:00', '08:11'); expect(e.bem.tomados).toEqual({})
  })
  it('avisos: discretos, só do que falta, sem passar dos números reservados', () => {
    const e = novo(); expect(avisosDoBem(e, agora)).toEqual([])
    e.bem.remedios = [{ id: 'a', nome: 'Segredo', horas: ['08:00', '20:00'], desde: '2027-01-01', avisar: true }]; e.bem.lembraAgua = { ini: '09:00', fim: '20:00', cada: 60 }
    let xs = avisosDoBem(e, agora); expect(JSON.stringify(xs)).not.toContain('Segredo'); expect(new Set(xs.map(x => x.id)).size).toBe(xs.length); expect(xs.every(x => x.quando > agora && x.id > 2000 && x.id < 9001)).toBe(true); expect(xs.filter(x => x.id < 3000)).toHaveLength(13)
    const antes = xs.filter(x => x.id > 3000).length; beber(e, H, 2000); tomar(e, H, 'a 20:00', '09:00'); xs = avisosDoBem(e, agora); expect(xs.filter(x => x.id > 3000).length).toBeLessThan(antes); expect(xs.filter(x => x.id < 3000)).toHaveLength(12)
  })
  it('horas do lembrete', () => { expect(horasDaAgua({ ini: '09:00', fim: '13:00', cada: 120 })).toEqual(['09:00', '11:00', '13:00']); expect(horasDaAgua({ ini: '20:00', fim: '09:00', cada: 60 })).toEqual([]) })
  it('proteína', () => expect(proteina([{ id: '1', data: H, qual: 'cafe', texto: 'x', prot: 6 }, { id: '2', data: H, qual: 'jantar', texto: 'y' }])).toBe(6))
})
describe('gráficos', () => {
  it('só compara com cinco dias de cada lado', () => {
    const e = novo(); for (let i = 0; i < 12; i++) { const d = mais(H, -i); e.diario[d] = { humor: i % 2 ? 5 : 3 }; if (i % 2) e.treinos.push({ id: String(i), letra: 'A', data: d, fim: 'x', ex: {} }) }
    const xs = serie(e, H, 30); expect(xs).toHaveLength(30); expect(xs.at(-1)!.data).toBe(H); expect(achados(xs)[0]).toMatchObject({ a: 5, b: 3, n: [6, 6] }); expect(achados(xs.slice(-8))).toEqual([])
  })
  it('marca os dias do ciclo, com e sem fim', () => { const e = novo(); e.ciclo.periodos = [{ ini: '2027-01-05', fim: '2027-01-08' }]; expect(serie(e, H, 40).filter(d => d.ciclo).map(d => d.data)).toEqual(['2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08']) })
})
describe('gastos', () => {
  const gs: Gasto[] = [{ id: '1', data: '2027-01-31', nome: 'Aluguel', valor: 1000, cat: 'casa', fixo: true, ate: '2027-03' }, { id: '2', data: '2027-02-02', nome: 'Feira', valor: 50, cat: 'mercado' }]
  it('fixo conta todo mês até o último', () => { expect(soma(gastosDo(gs, '2027-02'))).toBe(1050); expect(soma(gastosDo(gs, '2027-03'))).toBe(1000); expect(gastosDo(gs, '2027-04')).toEqual([]); expect(gastosDo(gs, '2026-12')).toEqual([]); expect(porCategoria(gs).map(c => c.k)).toEqual(['casa', 'mercado']) })
  it('lê do jeito que a pessoa escreve', () => { expect(lerGasto('mercado 54,90')).toEqual({ nome: 'Mercado', valor: 54.9 }); expect(lerGasto('R$ 1.250,00 aluguel')).toEqual({ nome: 'Aluguel', valor: 1250 }); expect(lerGasto('uber 23 reais')).toEqual({ nome: 'Uber', valor: 23 }); expect(lerGasto('uber')).toBeNull() })
  it('meses', () => { expect(mesMais('2027-01', -1)).toBe('2026-12'); expect(mesMais('2027-12', 1)).toBe('2028-01') })
})
describe('diário', () => {
  const ps = { '2027-03-12': { texto: 'Fui à praia com calma', fotos: [] }, '2027-02-01': { texto: 'Prova de cálculo', fotos: ['f'] } }
  it('busca por palavra, dia e mês', () => { expect(achaPaginas(ps, 'PRAIA')).toEqual(['2027-03-12']); expect(achaPaginas(ps, 'calculo')).toEqual(['2027-02-01']); expect(achaPaginas(ps, '1/2')).toEqual(['2027-02-01']); expect(achaPaginas(ps, '1/2/2026')).toEqual([]); expect(achaPaginas(ps, 'março')).toEqual(['2027-03-12']); expect(achaPaginas(ps, '')).toHaveLength(2) })
  it('trecho em volta da palavra', () => expect(trechoDe(`${'a '.repeat(100)}lua cheia`, 'lua')).toContain('lua cheia'))
})
it('saúde e diário só saem do aparelho com a chave ligada; gastos vão', () => {
  const e = novo(); beber(e, H, 300); e.bem.remedios = [{ id: 'a', nome: 'Segredo', horas: ['08:00'], desde: H }]; e.paginas[H] = { texto: 'íntimo', fotos: ['foto-d'] }; e.gastos = [{ id: 'g', data: H, nome: 'Feira', valor: 5, cat: 'mercado' }]
  const s = semSaude(e); expect(JSON.stringify(s)).not.toMatch(/Segredo|íntimo|foto-d|"agua"/); expect(fotosDe(s)).toEqual([]); expect(fotosDe(e)).toEqual(['foto-d']); expect(s.gastos).toHaveLength(1); expect(comMinhaSaude(normalizar(s), e)).toEqual(e)
})
it('relatório: conta só o mês e só até hoje', () => {
  const e = novo(); e.config.inicio = '2027-01-04'; e.checks = { 'topico:B1.1': '2027-02-01', 'topico:B1.2': '2027-01-30' }; e.tempo = [{ data: '2027-02-01', min: 50, area: 'ita' }, { data: '2027-01-31', min: 500, area: 'ita' }]; e.diario = { '2027-02-01': { sono: 4 }, '2027-02-02': { sono: 2 } }
  const r = resumoMes(e, '2027-02', H); expect(r.dias).toBe(2); expect(r.topicos).toEqual(['B1.1']); expect(r.ita).toBe(50); expect(r.saude.sono).toEqual({ m: 3, n: 2 }); expect(resumoMes(e, '2027-01', H).dias).toBe(31); expect(resumoMes(e, '2027-03', H).total).toBe(0)
})
