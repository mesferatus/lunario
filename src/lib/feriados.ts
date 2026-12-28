import type { Estado } from './tipos'
import { iso, mais } from './datas'

/** domingo de Páscoa (algoritmo de Meeus) */
export function pascoa(ano: number) {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114
  return iso(new Date(ano, Math.floor(n / 31) - 1, n % 31 + 1))
}
export interface Feriado { data: string; nome: string; /** ponto facultativo: aparece, mas não tira o trabalho */ facultativo?: boolean }
const FIXOS: [string, string][] = [['01-01', 'Ano Novo'], ['04-21', 'Tiradentes'], ['05-01', 'Dia do Trabalho'], ['09-07', 'Independência'], ['10-12', 'Nossa Senhora Aparecida'], ['11-02', 'Finados'], ['11-15', 'Proclamação da República'], ['11-20', 'Consciência Negra'], ['12-25', 'Natal']]
const cache = new Map<number, Feriado[]>()
/** feriados nacionais do ano, com Carnaval e Corpus Christi como ponto facultativo */
export function feriados(ano: number): Feriado[] {
  const g = cache.get(ano); if (g) return g
  const p = pascoa(ano), xs: Feriado[] = [...FIXOS.map(([d, nome]) => ({ data: `${ano}-${d}`, nome })), { data: mais(p, -2), nome: 'Sexta-feira Santa' }, { data: mais(p, -48), nome: 'Carnaval', facultativo: true }, { data: mais(p, -47), nome: 'Carnaval', facultativo: true }, { data: mais(p, 60), nome: 'Corpus Christi', facultativo: true }].sort((a, b) => a.data.localeCompare(b.data))
  cache.set(ano, xs); return xs
}
type Conf = Pick<Estado, 'config'>
export const feriadosDe = (e: Conf, ano: number): Feriado[] => [...(e.config.feriados ? feriados(ano) : []), ...e.config.folgas.filter(f => f.data.startsWith(String(ano)))]
/** nome do feriado ou da folga que tira o trabalho deste dia */
export const folgaEm = (e: Conf, data: string) => e.config.folgas.find(f => f.data === data)?.nome ?? (e.config.feriados ? feriados(+data.slice(0, 4)).find(f => f.data === data && !f.facultativo)?.nome : undefined)
