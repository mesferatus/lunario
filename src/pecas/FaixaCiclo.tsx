import { comecou, resumir } from '../lib/ciclo'
import { entre, hoje, relativa } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { vibrar } from '../lib/nativo'
import { ir } from '../lib/rota'
import { LuaReal } from '../telas/Hoje'
import { useTrancado } from './Tranca'
import { avisar } from './Ui'

/** em Hoje, só quando faz diferença: durante, perto ou atrasado */
export function FaixaCiclo() {
  const e = useEstado(), h = hoje(), fechado = useTrancado('corpo'), r = resumir(e.ciclo.periodos, h)
  if (fechado || !r.proximo) return null
  const falta = entre(h, r.proximo); if (!r.agora && (falta > 3 || r.atraso > 45)) return null
  return <section className="faixa-ciclo"><button type="button" onClick={() => ir('ciclo')}><LuaReal data={new Date()} tamanho={26} /><span>{r.agora ? `Dia ${r.diaDoCiclo} do ciclo` : falta > 0 ? `Seu ciclo deve recomeçar ${falta === 1 ? 'amanhã' : `em ${falta} dias`}` : falta === 0 ? 'Seu ciclo pode recomeçar hoje' : `O esperado era ${relativa(r.proximo)}`}</span></button>{!r.agora && falta <= 1 && <button type="button" className="texto-botao" onClick={() => { mudar(x => comecou(x, h)); vibrar(); avisar('Anotado.') }}>Começou</button>}</section>
}
