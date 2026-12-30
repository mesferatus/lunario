import type { Roupa } from '../dados/temas'
import { mais } from './datas'
import { pascoa } from './feriados'

/** O que está acontecendo no calendário: uma data festiva ou, sem ela, a estação do ano no Brasil. */
export interface Epoca { nome: string; roupa: Roupa; festa: boolean }
export function epocaDe(data: string): Epoca {
  const md = data.slice(5), ano = +data.slice(0, 4), p = pascoa(ano), entre = (a: string, b: string) => md >= a && md <= b, f = (nome: string, roupa: Roupa): Epoca => ({ nome, roupa, festa: true })
  if (md >= '12-30' || md <= '01-02') return f('Virada do ano', 'cartola')
  if (data >= mais(p, -50) && data <= mais(p, -46)) return f('Carnaval', 'plumas')
  if (data >= mais(p, -3) && data <= p) return f('Páscoa', 'coelha')
  if (entre('06-12', '06-30')) return f('Festa junina', 'palha')
  if (entre('10-28', '10-31')) return f('Dia das Bruxas', 'abobora')
  if (entre('12-15', '12-26')) return f('Natal', 'natal')
  if (entre('03-20', '06-20')) return { nome: 'Outono', roupa: 'outono', festa: false }
  if (entre('06-21', '09-21')) return { nome: 'Inverno', roupa: 'cachecol', festa: false }
  if (entre('09-22', '12-20')) return { nome: 'Primavera', roupa: 'flores', festa: false }
  return { nome: 'Verão', roupa: 'verao', festa: false }
}
/** o que a Luma veste: a escolha da pessoa, a estação, ou a roupa do tema, que cede às datas festivas */
export function roupaHoje(c: { roupa: string; semDatas?: boolean }, doTema: Roupa, data: string): Roupa {
  const x = epocaDe(data)
  return c.roupa === 'epoca' ? x.roupa : c.roupa === 'tema' ? !c.semDatas && x.festa ? x.roupa : doTema : c.roupa as Roupa
}
