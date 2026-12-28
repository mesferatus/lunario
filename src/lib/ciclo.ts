import type { Estado, Periodo } from './tipos'
import { entre, mais } from './datas'

/** Contas simples sobre as datas que a pessoa anotou. São estimativas: não servem para evitar gravidez nem para diagnóstico. */
export const PADRAO = { ciclo: 28, dura: 5 }
export const SINAIS: [string, string][] = [['colica', 'Cólica'], ['cabeca', 'Dor de cabeça'], ['seios', 'Seios sensíveis'], ['inchaco', 'Inchaço'], ['cansaco', 'Cansaço'], ['espinha', 'Espinhas'], ['fome', 'Mais fome'], ['sensivel', 'Mais sensível'], ['irritada', 'Irritação'], ['energia', 'Muita energia']]
export const FLUXOS = ['', 'leve', 'médio', 'intenso']
const media = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) / xs.length)

/** ordena, tira repetidos e junta períodos que se encostam */
export function arrumar(xs: Periodo[]): Periodo[] {
  const r: Periodo[] = []
  for (const x of xs.filter(p => /^\d{4}-\d\d-\d\d$/.test(p.ini)).map(p => p.fim && p.fim < p.ini ? { ini: p.fim, fim: p.ini } : { ...p }).sort((a, b) => a.ini.localeCompare(b.ini))) {
    const u = r.at(-1)
    if (u && entre(u.fim ?? u.ini, x.ini) <= 2) { const f = [u.fim, x.fim, x.ini === u.ini ? undefined : x.ini].filter(Boolean).sort().at(-1); if (f && f !== u.ini) u.fim = f }
    else r.push(x)
  }
  return r
}
export interface Resumo { dias: number; dura: number; de: number; ate: number; usados: number; proximo?: string; cedo?: string; tarde?: string; fertilIni?: string; fertilFim?: string; diaDoCiclo?: number; atraso: number; agora?: Periodo }
export function resumir(ps: Periodo[], hoje: string): Resumo {
  const xs = ps.filter(p => p.ini <= hoje), saltos = xs.slice(1).map((p, i) => entre(xs[i].ini, p.ini)).filter(n => n >= 15 && n <= 60).slice(-6), duras = xs.filter(p => p.fim).map(p => entre(p.ini, p.fim!) + 1).filter(n => n <= 14).slice(-6)
  const dias = saltos.length ? media(saltos) : PADRAO.ciclo, dura = duras.length ? media(duras) : PADRAO.dura, de = saltos.length ? Math.min(...saltos) : dias, ate = saltos.length ? Math.max(...saltos) : dias, u = xs.at(-1)
  const base = { dias, dura, de, ate, usados: saltos.length, atraso: 0 }
  if (!u) return base
  const proximo = mais(u.ini, dias), ovula = mais(proximo, -14)
  return { ...base, proximo, cedo: mais(u.ini, de), tarde: mais(u.ini, ate), fertilIni: mais(ovula, -5), fertilFim: mais(ovula, 1), diaDoCiclo: entre(u.ini, hoje) + 1, atraso: Math.max(0, entre(proximo, hoje)), agora: !u.fim && entre(u.ini, hoje) < 12 || u.fim && u.fim >= hoje ? u : undefined }
}
export type TipoDia = 'menstruou' | 'previsto' | 'fertil' | null
export function tipoDoDiaCiclo(ps: Periodo[], r: Resumo, data: string, hoje: string): TipoDia {
  if (ps.some(p => data >= p.ini && data <= (p.fim ?? (p === r.agora ? hoje : p.ini)))) return 'menstruou'
  if (r.proximo && data > hoje) for (let i = 0; i < 6; i++) {
    const p = mais(r.proximo, i * r.dias); if (data >= p && data < mais(p, r.dura)) return 'previsto'
    if (data >= mais(p, -19) && data <= mais(p, -13)) return 'fertil'
  } else if (r.fertilIni && data >= r.fertilIni && data <= r.fertilFim! && data <= hoje) return 'fertil'
  return null
}
/** "Começou": abre um período novo. "Terminou": fecha o que está aberto. */
export const comecou = (e: Estado, data: string) => { e.ciclo.periodos = arrumar([...e.ciclo.periodos, { ini: data }]) }
export const terminou = (e: Estado, data: string) => { const p = e.ciclo.periodos.filter(x => x.ini <= data).at(-1); if (p) p.fim = data }
/** toque no calendário: cria, estica, encurta ou apaga */
export function alternarDia(e: Estado, data: string) {
  const ps = e.ciclo.periodos, i = ps.findIndex(p => data >= p.ini && data <= (p.fim ?? p.ini))
  if (i >= 0) { const p = ps[i]; if (data === p.ini) { if (!p.fim || p.fim === p.ini) ps.splice(i, 1); else p.ini = mais(p.ini, 1) } else p.fim = mais(data, -1) }
  else e.ciclo.periodos = arrumar([...ps, { ini: data, fim: data }])
}

// ---------- trazer de outro app ----------
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const numMes = (s: string) => { const k = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().slice(0, 3); return (MES.indexOf(k) + 1) || (EN.indexOf(k) + 1) }
const monta = (a: number, m: number, d: number) => { if (a < 100) a += 2000; const x = new Date(a, m - 1, d); return m >= 1 && m <= 12 && x.getMonth() === m - 1 && x.getDate() === d && a > 1990 && a < 2100 ? `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null }
/** Lê datas de um texto, uma linha por ciclo: "03/11/2026 a 07/11/2026", "2026-11-03, 5 dias" ou só o começo. Sem ano, usa o do último citado. */
export function lerDatas(texto: string, hoje: string): { periodos: Periodo[]; ignoradas: string[] } {
  const periodos: Periodo[] = [], ignoradas: string[] = []; let ano = +hoje.slice(0, 4), dito = false
  const RE = /(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})|(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})(?!\d)|(\d{1,2})[/.](\d{1,2})(?![/.\d])|(\d{1,2})\s*(?:de\s+)?([a-zç]{3,9})\.?(?:\s*(?:de\s+)?(\d{4}))?|([a-z]{3,9})\.?\s+(\d{1,2})(?:,?\s*(\d{4}))?/gi
  for (const bruta of texto.split(/\r?\n|;(?=\s*\d)/)) {
    const linha = bruta.trim(); if (!linha) continue
    const so = linha.match(/^(20\d\d)\D*$/); if (so) { ano = +so[1]; dito = true; continue }
    const achadas: string[] = []
    // o ano escrito no fim vale para a linha inteira
    const doFim = linha.match(/\b(20\d\d)\b(?!.*\b20\d\d\b)/); if (doFim) { ano = +doFim[1]; dito = true }
    const resto = linha.replace(RE, (t, a, b, c, d1, m1, a1, d2, m2, d3, m3, a3, m4, d4, a4) => {
      const semAno = (m: number, d: number) => { let x = monta(ano, m, d); if (x && !dito && x > hoje) x = monta(ano - 1, m, d); return x }
      const x = a ? monta(+a, +b, +c) : d1 ? monta(+a1, +m1, +d1) : d2 ? semAno(+m2, +d2) : d3 ? numMes(m3) ? a3 ? monta(+a3, numMes(m3), +d3) : semAno(numMes(m3), +d3) : null : numMes(m4) ? a4 ? monta(+a4, numMes(m4), +d4) : semAno(numMes(m4), +d4) : null
      if (!x) return t
      achadas.push(x); return ' '
    })
    if (!achadas.length || achadas.length > 2 || achadas[0] > hoje) { if (/\d/.test(linha)) ignoradas.push(linha.slice(0, 80)); continue }
    let [ini, fim] = achadas as [string, string | undefined]
    if (fim && fim < ini) { const troca = monta(+fim.slice(0, 4) + 1, +fim.slice(5, 7), +fim.slice(8)); if (troca && entre(ini, troca) <= 14) fim = troca; else [ini, fim] = [fim, ini] }
    const dura = resto.match(/(\d{1,2})\s*(?:dias?|days?|d\b)/i)
    if (!fim && dura && +dura[1] >= 1 && +dura[1] <= 14) fim = mais(ini, +dura[1] - 1)
    if (fim && entre(ini, fim) > 14) { ignoradas.push(linha.slice(0, 80)); continue }
    periodos.push(fim ? { ini, fim } : { ini })
  }
  return { periodos: arrumar(periodos), ignoradas }
}
