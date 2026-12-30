import { Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NOVIDADES } from '../dados/novidades'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { useEstado } from '../lib/estado'
import { ir } from '../lib/rota'
import { roupaHoje } from '../lib/epoca'
import { hoje } from '../lib/datas'
import { useTema } from '../lib/tema'
import { numeroDa, VERSAO } from '../lib/versao'
import { Luma } from './Luma'
import { Folha } from './Ui'

export const abrirNovidades = () => dispatchEvent(new Event('lunario:novidades'))
/** o que a pessoa ainda não viu; quem vem de antes do guia vê só as duas últimas, para não cansar */
export function novasDesde(viu: string | undefined, agora = VERSAO) { const xs = NOVIDADES.filter(n => numeroDa(n.v) <= numeroDa(agora)); return viu ? xs.filter(n => numeroDa(n.v) > numeroDa(viu)) : xs.slice(0, 2) }

/** Depois de atualizar, uma faixa convida e some. O guia passa um cartão por vez e leva até a novidade. */
export function Novidades() {
  const { viu } = useDaqui(), e = useEstado(), t = useTema(), [guia, setG] = useState<ReturnType<typeof novasDesde> | null>(null), [i, setI] = useState(0), novas = novasDesde(viu)
  useEffect(() => { const f = () => { setI(0); setG(novasDesde('0.0.0')) }; addEventListener('lunario:novidades', f); return () => removeEventListener('lunario:novidades', f) }, [])
  const vista = () => mudarDaqui({ viu: VERSAO }), fechar = () => { setG(null); vista() }
  if (guia) {
    const xs = guia.flatMap(v => v.itens.map(x => ({ ...x, v: v.v }))), x = xs[Math.min(i, xs.length - 1)], fim = i >= xs.length - 1
    return <Folha titulo="O que mudou" aoFechar={fechar} rodape={<>{i > 0 && <button type="button" className="botao-3" onClick={() => setI(i - 1)}>Voltar</button>}<span className="vao" /><button type="button" className="botao" onClick={() => fim ? fechar() : setI(i + 1)}>{fim ? 'Pronto' : 'Próxima'}</button></>}>
      <div className="novidade" aria-live="polite" key={i}><Luma humor={fim ? 'festa' : 'animada'} roupa={roupaHoje(e.config, t.roupa, hoje())} tamanho={104} /><small>Versão {x.v} · {i + 1} de {xs.length}</small><h3>{x.nome}</h3><p>{x.texto}</p>{x.ir && <button type="button" className="botao-2" onClick={() => { const r = x.ir!; fechar(); ir(r) }}>{x.botao ?? 'Abrir'}</button>}</div></Folha>
  }
  if (!novas.length) return null
  return <div className="faixa-foco faixa-versao" role="status"><Sparkles size={18} aria-hidden="true" /><span><b>Lunário {VERSAO}</b> com novidades</span><button type="button" className="texto-botao" onClick={() => { setI(0); setG(novas) }}>Ver</button><button type="button" className="icone" aria-label="Agora não" onClick={vista}><X size={19} /></button></div>
}
