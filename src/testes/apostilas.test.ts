import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { EXERCICIOS, TOPICOS } from '../lib/conteudo'
import { blocos } from '../lib/texto'

const ler = <T>(f: string) => JSON.parse(readFileSync(`src/dados/estudos/${f}`, 'utf8')) as T
interface Questao { n: number; tema: string; topicos: string[]; letra: string; pede: string; md: string; copiar: string }
interface Prova { url: string; oficial?: boolean; trava?: boolean; urlIngles?: string; matematica: Questao[]; ingles: Questao[] }
interface Apostila { id: string; nome: string; parte: string; resumo: string; min: number; provas?: string[]; capitulos: { id: string; nome: string; topicos: string[] }[] }
const provas = ler<Record<string, Prova>>('provas.json'), apostilas = ler<Apostila[]>('apostilas.json')

test('cada questão de prova tem letra, resolução e versão curta para copiar', () => {
  for (const [id, p] of Object.entries(provas)) {
    expect(p.url, id).toContain(id)
    expect(new Set(p.matematica.map(q => q.n)).size, id).toBe(p.matematica.length)
    expect(p.ingles.length, `inglês ${id}`).toBe(p.urlIngles ? 10 : 0)
    expect(new Set(p.ingles.map(q => q.n)).size, `inglês ${id}`).toBe(p.ingles.length)
    for (const q of [...p.matematica, ...p.ingles]) {
      const onde = `${id}/${q.n} ${q.tema}`, linhas = q.copiar.split('\n').length
      expect('abcde', onde).toContain(q.letra); expect(q.tema && q.pede && q.md, onde).toBeTruthy()
      expect(linhas, onde).toBeGreaterThan(0); expect(linhas, onde).toBeLessThan(7)
      for (const t of q.topicos) expect(TOPICOS.has(t), `${onde} ${t}`).toBe(true)
    }
  }
})
test('cada questão está em um tema só, e o maior peso é 100', () => {
  const temas = ler<{ id: string; ingles?: boolean; questoes: string[]; tambem: string[]; topicos: string[]; peso: number }[]>('temas.json')
  const todas = Object.entries(provas).flatMap(([id, p]) => [...p.matematica.map(q => `${id}/${q.n}`), ...p.ingles.map(q => `${id}/i${q.n}`)])
  expect(temas.flatMap(t => t.questoes).sort()).toEqual(todas.sort())
  for (const t of temas) { expect(t.questoes.length, t.id).toBeGreaterThan(4); for (const x of t.topicos) expect(TOPICOS.has(x), x).toBe(true); for (const q of t.tambem) expect(t.questoes, t.id).not.toContain(q) }
  for (const lado of [true, false]) expect(Math.max(...temas.filter(t => !!t.ingles === lado).map(t => t.peso))).toBe(100)
})
test('o vocabulário não repete palavra e não usa prova de simulado', () => {
  const vs = ler<{ id: string; termo: string; pt: string; frase: string; frasePt: string; baralho: string; provas?: string[] }[]>('vocabulario.json')
  expect(new Set(vs.map(v => v.id)).size).toBe(vs.length); expect(new Set(vs.map(v => v.termo)).size).toBe(vs.length)
  for (const v of vs) { expect(v.id).toMatch(/^ing:/); expect(v.pt && v.frase && v.frasePt && v.baralho, v.termo).toBeTruthy(); for (const q of v.provas ?? []) { const [p, n] = q.split('/i'); expect(provas[p].trava, q).toBeFalsy(); expect(provas[p].ingles.some(x => x.n === +n), q).toBe(true) } }
})
test('as leituras têm link próprio, resumo e motivo', () => {
  const ls = ler<{ id: string; titulo: string; link: string; idioma: string; grupo: string; resumo: string; porque: string }[]>('leituras.json')
  expect(ls.length).toBeGreaterThan(24); expect(new Set(ls.map(l => l.id)).size).toBe(ls.length); expect(new Set(ls.map(l => l.link)).size).toBe(ls.length)
  for (const l of ls) { expect(l.link, l.titulo).toMatch(/^https:\/\/\S+$/); expect(['pt', 'en'], l.titulo).toContain(l.idioma); expect(l.titulo && l.grupo && l.resumo && l.porque, l.id).toBeTruthy() }
})
test('cada módulo do ITA com tópicos tem um resumo que cabe em uma página', () => {
  const rs = ler<{ id: string; nome: string; parte: string; modulo: string; md: string }[]>('resumos.json')
  const mods = new Set([...TOPICOS.values()].filter(o => o.p.id === 'ita').map(o => o.m.id))
  expect(rs.filter(r => r.parte === 'ita').map(r => r.modulo).sort()).toEqual([...mods].sort())
  for (const r of rs) { expect(blocos(r.md).length, r.nome).toBeGreaterThan(2); expect(r.md.length, r.nome).toBeLessThan(2400); expect(r.md.split('\n').filter(l => l.trim()).length, r.nome).toBeLessThan(48) }
})
test('as provas dos simulados ficam trancadas', () => expect(Object.keys(provas).filter(p => provas[p].trava).sort()).toEqual(['2025-1', '2025-2', '2026-1', '2026-2', '2027-1']))
test('todo passo a passo é de um exercício que existe, e o ITA tem todos', () => {
  const todos = readdirSync('src/dados/estudos').filter(f => f.startsWith('passos-')).map(f => ler<Record<string, string>>(f))
  for (const d of todos) for (const [id, md] of Object.entries(d)) { expect(EXERCICIOS.has(id), id).toBe(true); expect(md, id).toMatch(/^- /) }
  const ita = ler<Record<string, string>>('passos-ita.json')
  expect([...EXERCICIOS.values()].filter(o => o.p.id === 'ita' && !ita[o.x.id]).map(o => o.x.id)).toEqual([])
})
test('todo capítulo de apostila tem texto que a tela sabe mostrar', () => {
  expect(new Set(apostilas.map(a => a.id)).size).toBe(apostilas.length)
  for (const a of apostilas) {
    const textos = ler<Record<string, string>>(`apostila-${a.parte}.json`)
    expect(a.nome && a.resumo && a.min, a.id).toBeTruthy()
    for (const c of a.capitulos) { const md = textos[`${a.id}/${c.id}`]; expect(md, `${a.id}/${c.id}`).toBeTruthy(); expect(blocos(md).length, `${a.id}/${c.id}`).toBeGreaterThan(0); for (const t of c.topicos) expect(TOPICOS.has(t), t).toBe(true) }
    for (const q of a.provas ?? []) { const [p, n] = q.split('/'); expect(provas[p].matematica.some(x => x.n === +n), q).toBe(true) }
  }
})
