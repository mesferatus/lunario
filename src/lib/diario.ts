import type { Estado } from './tipos'
import { extenso } from './datas'

const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
/** da mais nova à mais antiga; a busca aceita palavra, 12/03, 12/03/2027 e nome do mês */
export function achaPaginas(ps: Estado['paginas'], q: string): string[] {
  const dias = Object.keys(ps).sort().reverse(), b = limpo(q.trim()); if (!b) return dias
  const m = b.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/)
  if (m) { const md = `${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; return dias.filter(d => d.slice(5) === md && (!m[3] || d.slice(0, 4) === m[3])) }
  return dias.filter(d => limpo(ps[d].texto).includes(b) || limpo(`${extenso(d)} de ${d.slice(0, 4)}`).includes(b))
}
/** um pedaço curto do texto, em volta do que foi buscado */
export function trechoDe(t: string, q = '', n = 110) {
  const x = t.replace(/\s+/g, ' ').trim(), i = q.trim() ? limpo(x).indexOf(limpo(q.trim())) : 0, de = Math.max(0, i - 30), parte = x.slice(de, de + n)
  return `${de ? '…' : ''}${parte}${de + n < x.length ? '…' : ''}`
}
