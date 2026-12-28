/** Datas sempre no horário do aparelho, como texto AAAA-MM-DD. */
export const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
export const DIAS_CURTOS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

const p = (n: number) => String(n).padStart(2, '0')
export const iso = (d: Date) => `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
export const ler = (s: string) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }
export const hoje = () => iso(new Date())
export const mais = (s: string, n: number) => { const d = ler(s); d.setDate(d.getDate() + n); return iso(d) }
export const maisMeses = (s: string, n: number) => {
  const d = ler(s), dia = d.getDate()
  d.setDate(1); d.setMonth(d.getMonth() + n)
  d.setDate(Math.min(dia, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
  return iso(d)
}
export const entre = (a: string, b: string) => Math.round((ler(b).getTime() - ler(a).getTime()) / 864e5)
export const diaSemana = (s: string) => ler(s).getDay()
/** a segunda-feira da semana em que a data cai */
export const segunda = (s: string) => mais(s, -((diaSemana(s) + 6) % 7))
/** ordem da semana começando na segunda */
export const SEMANA = [1, 2, 3, 4, 5, 6, 0]

export const minutos = (h: string) => { const [a, b] = h.split(':').map(Number); return a * 60 + b }
export const hora = (m: number) => `${p(Math.floor(m / 60) % 24)}:${p(m % 60)}`
/** 07:10 → 7h10, 08:00 → 8h */
export const falaHora = (h: string) => { const [a, b] = h.split(':'); return `${+a}h${b === '00' ? '' : b}` }
export const duracao = (m: number) => m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? p(m % 60) : ''}`

export const curta = (s: string) => { const [, m, d] = s.split('-'); return `${d}/${m}` }
export const extenso = (s: string) => { const d = ler(s); return `${d.getDate()} de ${MESES[d.getMonth()]}` }
export const relativa = (s: string, h = hoje()) => {
  const n = entre(h, s)
  return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : n > 1 && n < 7 ? DIAS[diaSemana(s)] : curta(s)
}
export const mesAno = (s: string) => { const d = ler(s); return `${MESES[d.getMonth()]} de ${d.getFullYear()}` }
