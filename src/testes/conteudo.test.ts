import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { AVULSO, CARTOES, EXERCICIOS, notasDe, PARTES, TOPICOS } from '../lib/conteudo'
import { blocos } from '../lib/texto'

const fonte = readFileSync('conteudo/ESTUDOS_Lunario.md', 'utf8'), linhas = fonte.split('\n')
const tudo = async () => Object.assign({}, ...await Promise.all(PARTES.map(p => notasDe(p.id)))) as Record<string, string>
const ts = [...TOPICOS.values()].map(o => o.t)

test('todo tópico do arquivo está no app, com frase, vídeo, anotação e cartões', async () => {
  const notas = await tudo()
  expect(ts).toHaveLength(linhas.filter(l => l.startsWith('#### ')).length)
  for (const t of ts) { expect(t.frase, t.id).toBeTruthy(); expect(t.videos.length, t.id).toBeGreaterThan(0); expect(notas[t.id]?.length, t.id).toBeGreaterThan(200); expect(t.cartoes.length, t.id).toBeGreaterThan(0); expect(t.exercicios.length + t.checks.length, t.id).toBeGreaterThan(0) }
})
test('todo vídeo e todo link do arquivo estão no app', async () => {
  const app = JSON.stringify([PARTES, AVULSO, await tudo()])
  const videos = new Set([...linhas.filter(l => /^\s*[▶➕🎓]|Correç/u.test(l)).join('\n').matchAll(/(?<![\w/-])(?=[\w-]*[A-Z\d_-])[\w-]{11}(?![\w-])/g)].map(m => m[0])), links = new Set([...fonte.matchAll(/https?:\/\/[^\s)>\]|"`]+/g)].map(m => m[0].replace(/[.,;:]+$/, '')))
  expect(videos.size).toBeGreaterThan(300)
  expect([...videos].filter(v => !app.includes(v))).toEqual([])
  expect([...links].filter(l => !/youtu\.?be/.test(l) && !app.includes(l))).toEqual([])
})
test('nenhuma palavra das anotações se perdeu', async () => {
  const limpa = (s: string) => s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), app = limpa((await tudo() && Object.values(await tudo()).join('\n')) + ' ' + JSON.stringify([PARTES, AVULSO]).replace(/\\n/g, '\n').replace(/\\"/g, '"'))
  const palavras = new Set(app.split(' ')), estrutura = /^(\d+h|Correções|Biblioteca|Estudos|check)$/, conteudo = fonte.slice(fonte.indexOf('## 2.4 ITA'))
  // a abertura do arquivo é instrução para quem programa; as horas viram número e os rótulos viram botões
  const faltam = limpa(conteudo).split(' ').filter(p => p.length > 2 && !estrutura.test(p) && !palavras.has(p))
  expect([...new Set(faltam)].slice(0, 30)).toEqual([])
})
test('cartões e exercícios têm ids únicos', () => { expect(CARTOES.size).toBe(ts.reduce((s, t) => s + t.cartoes.length, 0)); expect(EXERCICIOS.size).toBe(ts.reduce((s, t) => s + t.exercicios.length, 0)) })
test('os blocos mostram o texto inteiro da anotação', async () => {
  const so = (s: string) => s.replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase()
  for (const [id, md] of Object.entries(await tudo())) { const visto = so(JSON.stringify(blocos(md)).replace(/\\n/g, ' ')); for (const l of md.split('\n')) for (const p of l.replace(/https?:\S+/g, ' ').split(/[^\p{L}\p{N}]+/u).filter(x => x.length > 3)) if (!visto.includes(p.toLowerCase())) throw new Error(`${id}: sumiu “${p}” em ${l.slice(0, 80)}`) }
})
test('nada particular no conteúdo publicado', () => expect(fonte).not.toMatch(/^#+.*Minha tese/im))
