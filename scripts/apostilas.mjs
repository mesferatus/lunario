// Lê conteudo/provas, conteudo/passos e conteudo/apostilas e gera os arquivos que o app abre sob demanda.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SITE = 'https://www.civil.ita.br/posgrad/Prova_Selecao_'
const ler = (raiz, pasta) => { const d = join(raiz, 'conteudo', pasta); return existsSync(d) ? readdirSync(d).filter(f => f.endsWith('.md')).sort().map(f => [f.slice(0, -3), readFileSync(join(d, f), 'utf8')]) : [] }

/** "@n|tema|tópico|letra[|figura]", "? o que pede", a resolução e as linhas "= " que a pessoa copia */
export function lerProva(texto, nome = '') {
  return texto.split(/^@/m).slice(1).map(b => {
    const [cab, pede, ...corpo] = b.trim().split('\n'), [n, tema, topicos, letra, figura] = cab.split('|')
    if (!/^\d+$/.test(n) || !/^[a-e]$/.test(letra) || !pede?.startsWith('? ')) throw new Error(`questão fora do formato: ${nome} ${cab}`)
    const copiar = corpo.filter(l => l.startsWith('= ')).map(l => l.slice(2)), md = corpo.filter(l => !l.startsWith('= ')).join('\n').trim()
    if (!md || !copiar.length) throw new Error(`questão sem resolução: ${nome} ${n}`)
    return { n: +n, tema, topicos: topicos.split(',').map(t => `ita-${t}`), letra, pede: pede.slice(2), md, copiar: copiar.join('\n'), ...(figura ? { figura: true } : {}) }
  }).sort((a, b) => a.n - b.n)
}

/** "@tópico" e uma linha por exercício: "1 passo // passo // passo" */
export function lerPassos(texto, topicos, prefixo) {
  const saida = {}
  for (const b of texto.split(/^@/m).slice(1)) {
    const [cod, ...ls] = b.trim().split('\n'), t = topicos.get(prefixo + cod)
    if (!t) throw new Error(`passos de um tópico que não existe: ${cod}`)
    for (const l of ls.filter(Boolean)) {
      const m = l.match(/^(\d+) (.+)$/), x = m && t.exercicios[m[1] - 1]
      if (!x) throw new Error(`passos sem exercício: ${cod} ${l.slice(0, 40)}`)
      saida[x.id] = m[2].split(' // ').map(p => `- ${p}`).join('\n')
    }
  }
  return saida
}

/** corta nos títulos "# ", menos dentro de bloco de código */
const partesDe = texto => { const xs = []; let codigo = false; for (const l of texto.split('\n')) { if (l.startsWith('```')) codigo = !codigo; if (!codigo && l.startsWith('# ')) xs.push(l.slice(2)); else if (xs.length) xs[xs.length - 1] += '\n' + l } return xs }

/** cada questão fica em um tema só, pelo primeiro tópico; os outros tópicos vão para "tambem" */
export function agrupar(temas, provas) {
  const ids = Object.keys(provas).sort(), comIngles = ids.filter(p => provas[p].ingles.length)
  const saida = temas.map(t => ({ id: t.id, nome: t.nome, ...(t.ingles ? { ingles: true } : {}), topicos: t.topicos.map(x => `ita-${x}`), questoes: [], tambem: [] }))
  const doTopico = c => saida.find(t => !t.ingles && t.topicos.includes(c))
  for (const p of ids) {
    for (const q of provas[p].matematica) {
      const [dono, ...outros] = [...new Set(q.topicos.map(doTopico))]
      if (!dono) throw new Error(`prova ${p}, questão ${q.n}: sem tema`)
      dono.questoes.push(`${p}/${q.n}`); for (const o of outros) o?.tambem.push(`${p}/${q.n}`)
    }
    for (const q of provas[p].ingles) saida.find(t => t.id === (q.tema.startsWith('Gramática') ? 'ingles-gramatica' : 'ingles-texto')).questoes.push(`${p}/i${q.n}`)
  }
  for (const t of saida) {
    const base = t.ingles ? comIngles : ids, ultimas = base.slice(-8), em = ps => t.questoes.filter(q => ps.includes(q.split('/')[0])).length / ps.length
    Object.assign(t, { provas: new Set(t.questoes.map(q => q.split('/')[0])).size, media: +em(base).toFixed(2), recente: +em(ultimas).toFixed(2) })
  }
  // o peso junta a história toda com as provas recentes; inglês e matemática têm cada um a sua régua
  for (const lado of [false, true]) { const xs = saida.filter(t => !!t.ingles === lado), max = Math.max(...xs.map(t => t.media + t.recente)); for (const t of xs) t.peso = Math.round(100 * (t.media + t.recente) / max) }
  return saida.sort((a, b) => !!a.ingles - !!b.ingles || b.peso - a.peso)
}

/** "# baralho | grupo" e uma linha por palavra: "- termo | tradução | frase | tradução da frase" */
export function lerVocabulario(texto, provas = {}, marca = x => x) {
  // só as provas abertas viram exemplo: palavra de simulado não aparece antes da hora
  const questoes = Object.entries(provas).filter(([, p]) => !p.trava).flatMap(([id, p]) => p.ingles.map(q => [`${id}/i${q.n}`, `${q.md}\n${q.copiar}`.replace(/\*\*.+?\*\*/g, '').toLowerCase()]))
  return texto.split(/^# /m).slice(1).flatMap(b => {
    const [cab, ...ls] = b.trim().split('\n'), [baralho, grupo] = cab.split(' | ')
    if (!['prova', 'tecnico', 'aeroespacial'].includes(grupo)) throw new Error(`vocabulário sem grupo: ${cab}`)
    return ls.filter(Boolean).map(l => {
      const [termo, pt, frase, frasePt, ...sobra] = l.replace(/^- /, '').split(' | ')
      if (!frasePt || sobra.length) throw new Error(`palavra fora do formato: ${l}`)
      const acha = new RegExp(`(^|[^a-z])${termo}($|[^a-z])`), em = grupo === 'aeroespacial' ? [] : questoes.filter(([, t]) => acha.test(t)).map(([id]) => id)
      return { id: `ing:${marca(termo)}`, termo, pt, frase, frasePt, grupo, baralho, ...(em.length ? { provas: em } : {}) }
    })
  })
}

/** "# grupo" e, dentro, "- titulo: …" seguido de "  campo: valor" */
export function lerLeituras(texto, marca = x => x) {
  return partesDe(texto).flatMap(p => {
    const [grupo, ...linhas] = p.split('\n'), lista = []
    for (const l of linhas.filter(x => x.trim())) {
      const m = l.match(/^(- | {2})([a-z]+): (.+)$/)
      if (!m || !['titulo', 'autores', 'ano', 'link', 'idioma', 'resumo', 'porque'].includes(m[2])) throw new Error(`leitura fora do formato: ${l}`)
      if (m[1] === '- ') lista.push({ grupo: grupo.trim() })
      lista.at(-1)[m[2]] = m[2] === 'ano' ? +m[3] : m[3].trim()
    }
    for (const x of lista) for (const c of ['titulo', 'link', 'idioma', 'resumo', 'porque']) if (!x[c]) throw new Error(`leitura ${x.titulo}: falta ${c}`)
    return lista.map(x => ({ id: `lei:${marca(x.link)}`, ...x }))
  })
}

/** a primeira linha é "# nome | módulo"; o resto é a página */
export function lerResumo(texto, parte) {
  const fim = texto.indexOf('\n'), [nome, modulo] = texto.slice(2, fim).split(' | ').map(x => x.trim()), md = texto.slice(fim + 1).trim()
  if (!texto.startsWith('# ') || !modulo || !parte?.modulos.some(m => m.id === modulo)) throw new Error(`resumo sem módulo: ${nome}`)
  return { id: `res-${modulo}`, nome, parte: parte.id, modulo, md }
}

export function gerar(raiz, partes, notas = {}, marca) {
  const saida = join(raiz, 'src/dados/estudos'), grava = (f, d) => writeFileSync(join(saida, f), JSON.stringify(d, null, 1) + '\n')
  mkdirSync(saida, { recursive: true })
  const topicos = new Map(partes.flatMap(p => p.modulos.flatMap(m => m.topicos.map(t => [t.id, t]))))
  const { OFICIAIS, SIMULADOS, SEM_INGLES } = JSON.parse(readFileSync(join(raiz, 'conteudo/provas/provas.json'), 'utf8'))
  const doIngles = new Map(ler(raiz, 'provas/ingles')), provas = {}
  // a primeira linha do arquivo diz se o ITA publicou o gabarito do inglês, que pode ser diferente do de matemática
  const inglesDe = id => {
    const texto = doIngles.get(id)
    if (!texto) return []
    if (!/^(com|sem) gabarito\n/.test(texto)) throw new Error(`inglês ${id}: falta dizer se tem gabarito`)
    return lerProva(texto, `inglês ${id}`)
  }
  for (const [id, texto] of ler(raiz, 'provas')) {
    const matematica = lerProva(texto, id)
    for (const q of [...matematica, ...inglesDe(id)]) for (const t of q.topicos) if (!topicos.has(t)) throw new Error(`prova ${id}, questão ${q.n}: tópico ${t} não existe`)
    provas[id] = { url: `${SITE}PG-EIA_${id}oSem.pdf`, ...(SEM_INGLES.includes(id) ? {} : { urlIngles: `${SITE}Ingles_PG-EIA_${id}oSem.pdf` }), ...(OFICIAIS.includes(id) ? { oficial: true } : {}), ...(SIMULADOS.includes(id) ? { trava: true } : {}), matematica, ...(doIngles.get(id)?.startsWith('com') ? { inglesOficial: true } : {}), ingles: inglesDe(id) }
  }
  grava('provas.json', provas)
  const temas = agrupar(JSON.parse(readFileSync(join(raiz, 'conteudo/provas/temas.json'), 'utf8')), provas)
  grava('temas.json', temas)
  const vocabulario = ler(raiz, 'vocabulario').flatMap(([, texto]) => lerVocabulario(texto, provas, marca))
  grava('vocabulario.json', vocabulario)
  const leituras = ler(raiz, 'leituras').flatMap(([, texto]) => lerLeituras(texto, marca))
  grava('leituras.json', leituras)
  const resumos = partes.flatMap(p => ler(raiz, `resumos/${p.id}`).map(([, texto]) => lerResumo(texto, p)))
  grava('resumos.json', resumos)
  let passos = 0
  for (const [parte, texto] of ler(raiz, 'passos')) { const d = lerPassos(texto, topicos, parte === 'ita' ? 'ita-' : ''); passos += Object.keys(d).length; grava(`passos-${parte}.json`, d) }
  const lista = []
  for (const parte of partes) {
    const textos = {}
    for (const [f, texto] of ler(raiz, `apostilas/${parte.id}`)) {
      const [cab, ...escritos] = partesDe(texto), linhas = cab.split('\n'), campo = k => linhas.find(l => l.startsWith(`${k}: `))?.slice(k.length + 2) ?? ''
      const id = f.replace(/^\d+-/, ''), mod = parte.modulos.find(m => m.id === campo('modulo'))
      if (!mod) throw new Error(`apostila ${f}: módulo não existe`)
      // "# *" vira um capítulo para cada tópico do módulo, aberto pela frase dele
      const caps = escritos.flatMap(c => c.startsWith('*') ? mod.topicos.map(t => `${t.nome} | ${t.cod}\n${t.frase}`) : [c]), capitulos = caps.map((c, i) => {
        const fim = c.indexOf('\n'), [nome, cods] = c.slice(0, fim).split(' | '), md = c.slice(fim + 1).trim(), cid = `c${i + 1}`
        const tps = (cods ?? '').split(',').map(x => x.trim()).filter(Boolean).map(x => parte.id === 'ita' ? `ita-${x}` : x)
        for (const t of tps) if (!topicos.has(t)) throw new Error(`apostila ${id}: tópico ${t} não existe`)
        if (!md) throw new Error(`apostila ${id}: capítulo vazio ${nome}`)
        textos[`${id}/${cid}`] = md
        return { id: cid, nome, topicos: tps, ...(tps.length ? { junta: true } : {}) }
      })
      // capítulo com "junta" segue com a anotação e os exercícios de cada tópico: o tempo de leitura conta os dois
      const conta = s => s.split(/\s+/).length, seus = capitulos.flatMap(c => c.topicos)
      const palavras = capitulos.reduce((s, c) => s + conta(textos[`${id}/${c.id}`]), 0) + seus.reduce((s, t) => s + conta(notas[parte.id]?.[t] ?? ''), 0)
      const questoes = Object.entries(provas).flatMap(([p, d]) => d.matematica.filter(q => seus.includes(q.topicos[0])).map(q => `${p}/${q.n}`))
      lista.push({ id, nome: linhas[0].trim(), parte: parte.id, resumo: campo('resumo'), min: Math.max(5, Math.round(palavras / 130)), ...(campo('modulo') ? { modulo: campo('modulo') } : {}), ...(questoes.length ? { provas: questoes } : {}), capitulos })
    }
    if (Object.keys(textos).length) grava(`apostila-${parte.id}.json`, textos)
  }
  if (lista.length) grava('apostilas.json', lista)
  const q = Object.values(provas).reduce((s, p) => s + p.matematica.length + p.ingles.length, 0)
  console.log(`provas ${Object.keys(provas).length} com ${q} questões · passo a passo ${passos} · apostilas ${lista.length} com ${lista.reduce((s, a) => s + a.capitulos.length, 0)} capítulos · temas ${temas.length} · vocabulário ${vocabulario.length} · leituras ${leituras.length} · resumos ${resumos.length}`)
}
