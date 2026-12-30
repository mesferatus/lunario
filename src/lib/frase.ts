import { diaSemana, hora, iso, mais, segunda } from './datas'
import type { Repete } from './tipos'

/** Criação rápida: "prova sexta 14h" vira texto, data e hora. */
const SEM = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado']
const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** `dia` é o dia já escolhido na tela: vale quando a frase só diz a hora ou a repetição */
export function entender(entrada: string, agora = new Date(), dia = iso(agora)): { texto: string; data?: string; hora?: string; repete?: Repete } {
  let repete: Repete | undefined, s = ` ${entrada.trim()} `, data: string | undefined, h: string | undefined
  const h0 = iso(agora)
  const tira = (re: RegExp, f: (m: RegExpMatchArray) => boolean | void) => { const m = s.match(re); if (m && f(m) !== false) s = s.replace(m[0], ' ') }
  tira(/\s(?:todos os dias|todo (?:santo )?dia)(?=[\s,.])/i, () => { repete = { cada: 1, unidade: 'dia' } })
  if (!repete) tira(/\s(?:(?:em )?dias úteis|de segunda a sexta)(?=[\s,.])/i, () => { repete = { cada: 1, unidade: 'semana', dias: [1, 2, 3, 4, 5] } })
  if (!repete) tira(/\s(?:toda|todo|todas as|todos os) ((?:domingo|segunda|ter[cç]a|quarta|quinta|sexta|s[aá]bado)s?(?:-feira)?(?:(?:, | e )(?:domingo|segunda|ter[cç]a|quarta|quinta|sexta|s[aá]bado)s?(?:-feira)?)*)(?=[\s,.])/i, m => { repete = { cada: 1, unidade: 'semana', dias: m[1].split(/, | e /).map(d => SEM.indexOf(limpo(d).replace(/-feira$/, '').replace(/s$/, ''))).sort((a, b) => a - b) } })
  if (!repete) tira(/\s(?:toda semana|todo m[eê]s|a cada (\d{1,2}) (dias?|semanas?|m[eê]s(?:es)?))(?=[\s,.])/i, m => { const u = limpo(m[2] ?? m[0]); repete = { cada: Math.max(1, +(m[1] ?? 1)), unidade: u.includes('dia') ? 'dia' : u.includes('semana') ? 'semana' : 'mes' } })
  // "estudar 2h de matemática" é duração, não horário
  tira(/\s(?:às |as |à |a )?([01]?\d|2[0-3])(?:h([0-5]\d)?|:([0-5]\d))(?=[\s,.])/i, m => {
    const resto = s.slice(m.index! + m[0].length), antes = s.slice(0, m.index! + 1); if (!/^\s(?:às|as|à|a)\s/i.test(m[0]) && (/^ (?:de (?!segunda|ter|quarta|quinta|sexta|s[aá]bado|domingo|hoje|amanh)|por (?:dia|semana)|seguidas)/i.test(resto) || /\s(?:por|durante|umas?) $/i.test(antes))) return false
    h = hora(+m[1] * 60 + +(m[2] ?? m[3] ?? 0)) })
  tira(/\s(?:dia |em |até )?(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?=[\s,.])/i, m => {
    const d = +m[1], mes = +m[2]; let a = m[3] ? +m[3] + (m[3].length === 2 ? 2000 : 0) : agora.getFullYear()
    const x = () => new Date(a, mes - 1, d)
    if (x().getMonth() !== mes - 1 || x().getDate() !== d) return false
    if (!m[3] && iso(x()) < h0) a++
    data = iso(x())
  })
  if (!data) tira(/\s(?:para |até |pra )?(depois de amanhã|amanhã|amanha|hoje)(?=[\s,.])/i, m => { const k = limpo(m[1]); data = mais(h0, k === 'hoje' ? 0 : k === 'amanha' ? 1 : 2) })
  if (!data) tira(/\s(?:na |no |até |pra |para )?(próxim[ao] |proxim[ao] )?(domingo|segunda|ter[cç]a|quarta|quinta|sexta|s[aá]bado)(?:-feira)?(?=[\s,.])(?! (?:via|parte|vez|fase|etapa|chamada|dose|op[cç][aã]o|unidade|lista|quest[aã]o|edi[cç][aã]o|vers[aã]o|temporada|semana|pessoa)s?[\s,.])/i, m => {
    const alvo = SEM.indexOf(limpo(m[2])); let d = (alvo - agora.getDay() + 7) % 7 || 7
    if (m[1] && segunda(mais(h0, d)) === segunda(h0)) d += 7
    data = mais(h0, d)
  })
  const texto = s.replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').trim().replace(/[,\s]+$/, '')
  if (repete && !data) data = repete.dias ? [0, 1, 2, 3, 4, 5, 6].map(n => mais(dia, n)).find(d => repete!.dias!.includes(diaSemana(d))) : dia
  return { texto: texto || entrada.trim(), data: data ?? (h ? dia : undefined), hora: h, ...(repete ? { repete } : {}) }
}
