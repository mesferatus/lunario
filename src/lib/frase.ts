import { hora, iso, mais, segunda } from './datas'

/** Criação rápida: "prova sexta 14h" vira texto, data e hora. */
const SEM = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado']
const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function entender(entrada: string, agora = new Date()): { texto: string; data?: string; hora?: string } {
  let s = ` ${entrada.trim()} `, data: string | undefined, h: string | undefined
  const h0 = iso(agora)
  const tira = (re: RegExp, f: (m: RegExpMatchArray) => boolean | void) => { const m = s.match(re); if (m && f(m) !== false) s = s.replace(m[0], ' ') }
  tira(/\s(?:às |as |à |a )?([01]?\d|2[0-3])(?:h([0-5]\d)?|:([0-5]\d))(?=[\s,.])/i, m => { h = hora(+m[1] * 60 + +(m[2] ?? m[3] ?? 0)) })
  tira(/\s(?:dia |em |até )?(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?=[\s,.])/i, m => {
    const d = +m[1], mes = +m[2]; let a = m[3] ? +m[3] + (m[3].length === 2 ? 2000 : 0) : agora.getFullYear()
    const x = () => new Date(a, mes - 1, d)
    if (x().getMonth() !== mes - 1 || x().getDate() !== d) return false
    if (!m[3] && iso(x()) < h0) a++
    data = iso(x())
  })
  if (!data) tira(/\s(?:para |até |pra )?(depois de amanhã|amanhã|amanha|hoje)(?=[\s,.])/i, m => { const k = limpo(m[1]); data = mais(h0, k === 'hoje' ? 0 : k === 'amanha' ? 1 : 2) })
  if (!data) tira(/\s(?:na |no |até |pra |para )?(próxim[ao] |proxim[ao] )?(domingo|segunda|ter[cç]a|quarta|quinta|sexta|s[aá]bado)(?:-feira)?(?=[\s,.])/i, m => {
    const alvo = SEM.indexOf(limpo(m[2])); let d = (alvo - agora.getDay() + 7) % 7 || 7
    if (m[1] && segunda(mais(h0, d)) === segunda(h0)) d += 7
    data = mais(h0, d)
  })
  const texto = s.replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').trim().replace(/[,\s]+$/, '')
  return { texto: texto || entrada.trim(), data: data ?? (h ? h0 : undefined), hora: h }
}
