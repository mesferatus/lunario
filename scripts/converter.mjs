// Lê conteudo/ESTUDOS_Lunario.md e gera src/dados/estudos/*.json, sem resumir nada.
// Rode com "npm run conteudo" depois de mudar o texto. Os ids nascem do número do tópico,
// do id do vídeo e do texto do cartão: atualizar o conteúdo não mexe nos checks já feitos.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gerar } from './apostilas.mjs'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')

export const marca = s => {
  let h = 5381
  for (const c of s) h = ((h * 33) ^ c.codePointAt(0)) >>> 0
  return h.toString(36)
}

const videos = l => l.split(' · ').map(p => {
  const m = p.trim().match(/^([\w-]{11})(?:\s+\((.+)\))?$/)
  if (!m) throw new Error(`vídeo fora do formato: ${p}`)
  return m[2] ? { id: m[1], nota: m[2] } : { id: m[1] }
})

/** "(1) pergunta [resposta] (2) …": a resposta é o último colchete que fecha no fim do item. */
export function lerExercicios(texto) {
  const partes = []
  let resto = texto.trim(), n = 1
  if (!resto.startsWith('(1)')) return [{ p: resto }]
  while (resto) {
    resto = resto.slice(`(${n})`.length)
    const prox = resto.indexOf(` (${n + 1}) `)
    partes.push((prox < 0 ? resto : resto.slice(0, prox)).trim())
    resto = prox < 0 ? '' : resto.slice(prox + 1)
    n++
  }
  return partes.map(item => {
    let corr
    const c = item.match(/\s*Correções: ([\w-]{11}(?: · [\w-]{11})*)$/)
    if (c) { corr = videos(c[1]); item = item.slice(0, c.index) }
    let r
    if (item.endsWith(']')) {
      let i = item.length - 1, nivel = 0
      for (; i >= 0; i--) { if (item[i] === ']') nivel++; if (item[i] === '[' && --nivel === 0) break }
      r = item.slice(i + 1, -1); item = item.slice(0, i).trim()
    }
    return { p: item, ...(r ? { r } : {}), ...(corr ? { corr } : {}) }
  })
}

export function lerCartao(l) {
  const t = l.slice(2), i = t.indexOf('? → ') >= 0 ? t.indexOf('? → ') + 1 : t.lastIndexOf(' → ')
  if (i < 0) throw new Error(`cartão sem resposta: ${l}`)
  return { f: t.slice(0, i).trim(), v: t.slice(i).replace(/^\s*→\s*/, '').trim() }
}

const PARTES = { '2.4': 'ita', '2.5.1': 'base', '2.5.2': 'ia', '2.5.3': 'blue', '2.5.4': 'java' }

export function converter(md) {
  const partes = [], avulso = { guia: '', estudos: '', biblioteca: '', provas: '' }
  let parte, mod, top, onde = 'nada', codigo = false
  const junta = (o, k, l) => { o[k] = (o[k] ? o[k] + '\n' : '') + l }
  for (const l of md.split('\n')) {
    if (l.startsWith('```')) codigo = !codigo
    let m
    if (!codigo && (m = l.match(/^## ([\d.]+) (.+)$/))) {
      mod = top = parte = undefined
      const id = PARTES[m[1]]
      if (id) { parte = { id, nome: m[2], intro: '', modulos: [] }; partes.push(parte); onde = 'parte' }
      else onde = m[1] === '2.3' ? 'guia' : m[1] === '2.5' ? 'estudos' : 'biblioteca'
      continue
    }
    if (!codigo && (m = l.match(/^### (.+)$/))) {
      top = undefined
      if (m[1] === 'Provas antigas') { mod = undefined; onde = 'provas'; continue }
      const t = m[1].match(/^(?:Módulo )?([A-Z]?\d+)\. (.+?)(?: \((?:semana de )?(\d\d)\/(\d\d)\))?(?: \((\d+)h\))?$/)
      if (!t) throw new Error(`módulo fora do formato: ${l}`)
      mod = { id: parte.id === 'ita' ? `ita-${t[1]}` : t[1], cod: t[1], nome: t[2], ...(t[3] ? { data: `2027-${t[4]}-${t[3]}` } : {}), ...(t[5] ? { horas: +t[5] } : {}), intro: '', checks: [], notion: [], topicos: [] }
      parte.modulos.push(mod); onde = 'modulo'
      continue
    }
    if (!codigo && (m = l.match(/^#### ([A-Z]?\d+\.\d+) (.+)$/))) {
      top = { id: parte.id === 'ita' ? `ita-${m[1]}` : m[1], cod: m[1], nome: m[2], videos: [], extras: [], aulas: [], notion: [], guias: '', checks: [], frase: '', nota: '', cartoes: [], exercicios: [], fontes: '', depois: '' }
      mod.topicos.push(top); onde = 'topo'
      continue
    }
    if (!codigo && l === '---') continue
    if (['guia', 'estudos', 'biblioteca', 'provas'].includes(onde)) { junta(avulso, onde, l); continue }
    if (onde === 'nada' || onde === 'parte') { if (parte) junta(parte, 'intro', l); continue }
    const alvo = top ?? mod
    if (!codigo && l.startsWith('📖 ')) { alvo.notion.push(...l.slice(3).split(' · ')); continue }
    if (!codigo && (m = l.match(/^- \[ \] (.+)$/))) { (onde === 'topo' ? top : mod).checks.push({ id: marca(m[1]), t: m[1] }); continue }
    if (onde === 'modulo') { junta(mod, 'intro', l); continue }
    if (onde === 'topo') {
      if (l.startsWith('▶ ')) top.videos = videos(l.slice(2))
      else if (l.startsWith('➕ ')) top.extras = videos(l.slice(2))
      else if (l.startsWith('🎓 ')) top.aulas = videos(l.slice(3))
      else if (l === '**Anotação completa**') onde = 'nota'
      else if (l.trim()) junta(top, 'guias', l)
      continue
    }
    if (!codigo && l.startsWith('**Em uma frase:** ')) { top.frase = l.slice(18); continue }
    if (!codigo && l === '**Cartões**') { onde = 'cartoes'; continue }
    if (!codigo && l.startsWith('**Fontes:** ')) { top.fontes = l.slice(12); onde = 'fim'; continue }
    if (!codigo && l.startsWith('**Exercícios:** ')) { top.exercicios = lerExercicios(l.slice(16)); onde = 'fim'; continue }
    if (onde === 'cartoes' && l.startsWith('- ')) { top.cartoes.push(lerCartao(l)); continue }
    if (onde === 'cartoes' && l.trim()) onde = 'nota'
    if (onde === 'nota') { junta(top, 'nota', l); continue }
    if (l.trim()) junta(top, 'depois', l)
  }
  for (const p of partes) {
    p.intro = p.intro.trim()
    for (const x of p.modulos) {
      x.intro = x.intro.trim()
      for (const t of x.topicos) {
        t.nota = t.nota.trim()
        t.cartoes = t.cartoes.map(c => ({ id: `${t.id}:${marca(c.f)}`, ...c }))
        t.exercicios = t.exercicios.map(e => ({ id: `${t.id}:${marca(e.p)}`, ...e }))
      }
    }
  }
  for (const k in avulso) avulso[k] = avulso[k].trim()
  return { partes, avulso }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { partes, avulso } = converter(readFileSync(join(raiz, 'conteudo/ESTUDOS_Lunario.md'), 'utf8'))
  const saida = join(raiz, 'src/dados/estudos')
  mkdirSync(saida, { recursive: true })
  // o índice abre junto com o app; o texto das anotações vem em separado, por parte
  const notas = {}
  for (const p of partes) for (const m of p.modulos) for (const t of m.topicos) { (notas[p.id] ??= {})[t.id] = t.nota; delete t.nota }
  writeFileSync(join(saida, 'indice.json'), JSON.stringify({ partes, avulso }, null, 1) + '\n')
  for (const p in notas) writeFileSync(join(saida, `notas-${p}.json`), JSON.stringify(notas[p], null, 1) + '\n')
  const ts = partes.flatMap(p => p.modulos.flatMap(m => m.topicos))
  const n = f => ts.reduce((s, t) => s + f(t), 0)
  console.log(`módulos ${partes.reduce((s, p) => s + p.modulos.length, 0)} · tópicos ${ts.length} · vídeos ${n(t => t.videos.length)} + ${n(t => t.extras.length)} extras + ${n(t => t.aulas.length)} aulas · cartões ${n(t => t.cartoes.length)} · exercícios ${n(t => t.exercicios.length)}`)
  gerar(raiz, partes, notas, marca)
}
