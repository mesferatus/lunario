// node scripts/conferir-links.mjs saida.json
// Pergunta ao YouTube o título de cada vídeo e visita cada link do conteúdo.
import { readFileSync, writeFileSync } from 'node:fs'

const dados = readFileSync('src/dados/estudos/indice.json', 'utf8') + ['ita', 'base', 'ia', 'blue', 'java'].map(p => readFileSync(`src/dados/estudos/notas-${p}.json`, 'utf8')).join('\n') + readFileSync('src/dados/estudos/leituras.json', 'utf8') + readFileSync('src/telas/Ita.tsx', 'utf8')
const ids = new Set(), indice = JSON.parse(readFileSync('src/dados/estudos/indice.json', 'utf8'))
for (const p of indice.partes) for (const m of p.modulos) for (const t of m.topicos) for (const v of [...t.videos, ...t.extras, ...t.aulas, ...t.exercicios.flatMap(x => x.corr ?? [])]) ids.add(v.id)
const provas = ['2025-1', '2025-2', '2026-1', '2026-2', '2027-1', '2024-2', '2024-1', '2023-2', '2023-1', '2022-2', '2022-1'].flatMap(p => { const [a, s] = p.split('-'); return ['', 'Ingles_'].map(i => `https://www.civil.ita.br/posgrad/Prova_Selecao_${i}PG-EIA_${a}-${s}oSem.pdf`) })
const links = new Set([...dados.matchAll(/https?:\/\/[^\s)>\]|"`\\<]+/g)].map(m => m[0].replace(/[.,;:]+$/, '')).filter(u => !/[${]|=ID|\/ID$|youtube-nocookie|\/watch\?v=$|\/embed\/$|notion\.com\/p\/$/.test(u)))
for (const p of provas) links.add(p)

const dorme = ms => new Promise(ok => setTimeout(ok, ms))
async function tenta(f) { let r; for (let i = 0; i < 3; i++) { try { r = await f() } catch (e) { r = { s: 0, erro: e.cause?.code ?? e.name } } if (r.s && r.s !== 429 && r.s < 500) return r; await dorme(1500 * (i + 1)) } return r }
async function fila(xs, n, f) { const it = xs[Symbol.iterator](); await Promise.all(Array.from({ length: n }, async () => { for (let x = it.next(); !x.done; x = it.next()) await f(x.value) })) }

const titulos = {}, videosRuins = {}, linksRuins = {}
await fila(ids, 6, async id => {
  const r = await tenta(async () => { const q = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`, { signal: AbortSignal.timeout(15_000) }); return { s: q.status, t: q.ok ? (await q.json()).title : undefined } })
  if (r.t) titulos[id] = r.t; else videosRuins[id] = r.s || r.erro
})
await fila(links, 8, async u => {
  const r = await tenta(async () => { const q = await fetch(u, { signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36', accept: 'text/html,application/pdf,*/*' } }); await q.body?.cancel(); return { s: q.status } })
  if (r.s < 200 || r.s >= 400) linksRuins[u] = r.s || r.erro
})
const ordem = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(process.argv[2], JSON.stringify({ videos: ids.size, links: links.size, titulos: ordem(titulos), videosRuins: ordem(videosRuins), linksRuins: ordem(linksRuins) }, null, 1))
console.log(`vídeos: ${ids.size}, com título: ${Object.keys(titulos).length}`, videosRuins, `links: ${links.size}`, linksRuins)
