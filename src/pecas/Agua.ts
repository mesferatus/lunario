import { beber, litros } from '../lib/bem'
import { hoje } from '../lib/datas'
import { estado, mudar } from '../lib/estado'
import { vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'
import { avisar } from './Ui'
import { lumaVem } from './Visita'

export const agoraHora = () => new Date().toTimeString().slice(0, 5)
/** um copo a mais; a Luma só comemora quando a meta do dia fecha */
export function maisAgua(ml: number) {
  const h = hoje(), antes = estado().bem.agua[h] ?? 0; vibrar(); tocar('feito'); mudar(e => beber(e, h, ml))
  const v = estado().bem.agua[h] ?? 0, meta = estado().bem.metaAgua
  if (antes < meta && v >= meta) lumaVem('Meta de água completa! Tô até com maré cheia.', 'festa', 'viva')
  else avisar(`${litros(v)} de ${litros(meta)} hoje.`, () => mudar(e => beber(e, h, -ml)))
}
