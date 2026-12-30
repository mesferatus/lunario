import { Droplet, Plus } from 'lucide-react'
import { dosesDo, litros, tomar } from '../lib/bem'
import { falaHora, hoje } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { ir } from '../lib/rota'
import { agoraHora, maisAgua } from './Agua'
import { Marca } from './Ui'

/** em Hoje, só para quem usa: a próxima dose e o copo de água à mão */
export function FaixaBem() {
  const e = useEstado(), b = e.bem, h = hoje(), falta = dosesDo(b, h).filter(d => !d.tomou), usa = !!b.lembraAgua || Object.keys(b.agua).length > 0; if (!usa && !falta.length) return null
  return <section className="faixa-bem">{falta[0] && <div><Marca nome={`${falta[0].r.nome}, ${falaHora(falta[0].hora)}`} feito={false} aoMudar={() => mudar(x => tomar(x, h, falta[0].chave, agoraHora()))} /><button type="button" className="item-texto" onClick={() => ir('cuidados/bem')}>{falta[0].r.nome}<small>{falaHora(falta[0].hora)}{falta.length > 1 && `, e mais ${falta.length - 1} hoje`}</small></button></div>}
    {usa && <div><Droplet size={22} aria-hidden="true" /><button type="button" className="item-texto" onClick={() => ir('cuidados/bem')}>{litros(b.agua[h] ?? 0)}<small>de {litros(b.metaAgua)} de água</small></button><button type="button" className="botao-2" aria-label={`Beber ${litros(b.copo)}`} onClick={() => maisAgua(b.copo)}><Plus size={18} />{litros(b.copo)}</button></div>}</section>
}
