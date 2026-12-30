import { describe, expect, test } from 'vitest'
import provas from '../dados/estudos/provas.json'
import temas from '../dados/estudos/temas.json'
import { APOSTILAS, type Provas } from '../lib/provas'
import textos from '../dados/estudos/apostila-ita.json'
import { FICHAS, FICHAS4 } from '../dados/treino'
import { opcaoDe } from '../dados/opcoes'
import { novo } from '../lib/estado'
import { diasDoWidget } from '../lib/widget'
import { ajustar, minutosDe, montarAjustado } from '../lib/treino'
import { livresDe, mapa, minutosPara, sortearQuestoes, terminarPratica, type Tema } from '../lib/temas'
import { falado, trechosDe } from '../lib/voz'

const PS = provas as unknown as Provas, TS = temas as unknown as Tema[], T = TS[0]
const gabarito = (id: string) => { const [p, n] = id.split('/'); return (n[0] === 'i' ? PS[p].ingles.find(q => q.n === +n.slice(1)) : PS[p].matematica.find(q => q.n === +n))!.letra.toUpperCase() }

describe('treino por tema', () => {
  test('não mostra questão de simulado guardado, e mostra depois de feito', () => {
    const e = novo(), antes = livresDe(e, T, PS); expect(antes.length).toBeGreaterThan(5); expect(antes.some(q => PS[q.split('/')[0]].trava)).toBe(false)
    e.provas['2025-1'] = { aberta: '2027-01-04' }; expect(livresDe(e, T, PS).length).toBeGreaterThan(antes.length)
  })
  test('sorteia sem repetir: as novas, depois as erradas, e as certas no fim', () => {
    const e = novo(), xs = livresDe(e, T, PS); xs.slice(0, 3).forEach(q => { e.metodo[q] = { ok: true, data: '2027-01-01' } }); e.metodo[xs[3]] = { ok: false, data: '2027-01-01' }
    const r = sortearQuestoes(e, T, PS, 99); expect(new Set(r).size).toBe(xs.length); expect(new Set(r.slice(-3))).toEqual(new Set(xs.slice(0, 3))); expect(r.at(-4)).toBe(xs[3]); expect(sortearQuestoes(e, T, PS, 5)).toHaveLength(5)
  })
  test('corrige, soma o tempo, leva as erradas ao caderno sem repetir e atualiza o mapa', () => {
    const e = novo(), qs = livresDe(e, T, PS).slice(0, 3), urg = mapa(e, TS)[0].urgencia
    const faz = (marcou: Record<string, string>) => { e.praticaAberta = { id: `p${e.praticas.length}`, nome: T.nome, tema: T.id, qs, marcou, comecou: '2027-01-10T10:00:00Z' }; return terminarPratica(e, PS, new Date('2027-01-10T10:20:00Z')) }
    const errada = gabarito(qs[1]) === 'A' ? 'B' : 'A'
    expect(faz({ [qs[0]]: gabarito(qs[0]), [qs[1]]: errada })).toBe('p0'); expect(e.praticaAberta).toBeUndefined()
    expect(e.praticas[0]).toMatchObject({ certas: [qs[0]], min: 20 }); expect(e.tempo.at(-1)).toMatchObject({ min: 20, area: 'ita' }); expect(e.erros).toHaveLength(2)
    const m = mapa(e, TS)[0]; expect(m).toMatchObject({ feitas: 2, certas: 1 }); expect(m.urgencia).toBeLessThan(urg)
    faz({}); expect(e.erros).toHaveLength(3)
  })
  test('o relógio segue o ritmo da prova', () => { expect(minutosPara(16)).toBe(90); expect(minutosPara(5)).toBe(28) })
})

describe('treino ajustado ao dia', () => {
  const todas = [...FICHAS, ...FICHAS4]
  test('cabe no tempo pedido e não deixa a ficha vazia', () => {
    for (const f of todas) for (const min of [20, 40, 60]) { const xs = ajustar(f.ex, 5, { min }); expect(xs.length).toBeGreaterThanOrEqual(2); expect(xs[0].x).toBe(f.ex[0]); expect(minutosDe(xs), `${f.letra} ${min}`).toBeLessThanOrEqual(min + 1) }
  })
  test('só com apoio: nenhum exercício de pé e nenhum repetido', () => {
    for (const f of todas) { const xs = ajustar(f.ex, 5, { como: 'apoiada' }); expect(xs.length).toBeGreaterThan(2); expect(new Set(xs.map(x => x.nome)).size).toBe(xs.length); for (const x of xs) expect(opcaoDe(x.nome)?.jeito, x.nome).not.toBe('de pé') }
  })
  test('pouca energia tira uma série; o treino guarda o ajuste', () => {
    const a = ajustar(FICHAS[0].ex, 5, {}), b = ajustar(FICHAS[0].ex, 5, { como: 'cansada' }); b.forEach((x, i) => expect(x.series).toBe(Math.max(1, a[i].series - 1)))
    const t = montarAjustado('A', 5, '2027-02-02', 't', { min: 20 }); expect(t.ajuste).toEqual({ min: 20 }); expect(Object.values(t.ex).every(x => x.series.length > 0)).toBe(true)
  })
})

describe('leitura em voz alta', () => {
  test('sinais de matemática viram palavras', () => {
    expect(falado('x² + 3 = 7')).toBe('x ao quadrado mais 3 igual a 7'); expect(falado('**1/2** e/ou km/h')).toBe('1 sobre 2 e/ou km/h'); expect(falado('√(a) ≤ aₙ')).toBe('raiz de a menor ou igual a a n'); expect(falado('2^10')).toBe('2 elevado a 10')
  })
  test('todas as apostilas do ITA viram trechos curtos, sem marcação sobrando', () => {
    const tx = textos as Record<string, string>
    for (const a of APOSTILAS.filter(x => x.parte === 'ita')) for (const c of a.capitulos) { const xs = trechosDe(tx[`${a.id}/${c.id}`]); expect(xs.length).toBeGreaterThan(0); for (const x of xs) { expect(x.length).toBeLessThan(480); expect(x).not.toMatch(/\*\*|```|https?:|\|/); expect(x.trim()).not.toBe('') } }
  })
})
test('widgets: cada dia leva treino, questão e lua, com a tela que abrem', () => {
  const e = novo(); e.ultimaQuestao = '2024-2/i5'
  for (const d of Object.values(diasDoWidget(e, '2027-02-02'))) { for (const k of ['treino', 'questao', 'lua'] as const) { expect(d[k].titulo).toBeTruthy(); expect(d[k].linhas).toBeTruthy(); expect(d[k].ir).toMatch(/^[a-z]/) } expect(d.questao.linhas).toContain('inglês 5') }
})
