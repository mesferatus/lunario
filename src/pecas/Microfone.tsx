import { Mic, RotateCcw, Settings } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { escutar, type Falha, type Ouvido, type Sessao } from '../lib/ditar'
import { abrirPermissoes, nativo } from '../lib/nativo'
import { pausar, useLeitura } from '../lib/voz'
import { Folha } from './Ui'
import { Luma } from './Luma'
import { roupaHoje } from '../lib/epoca'
import { hoje } from '../lib/datas'
import { useEstado } from '../lib/estado'
import { useTema } from '../lib/tema'

export { somar } from '../lib/ditar'
const noPc = () => navigator.userAgent.includes('Windows')
const AJUDA: Record<Falha, [string, string]> = {
  negado: ['O microfone está fechado para o Lunário', nativo ? 'Toque em Abrir permissões, escolha Microfone e marque Permitir durante o uso do app.' : 'Libere o microfone para este site nas permissões do navegador e tente de novo.'],
  rede: ['Sem internet para transcrever', 'O serviço de voz deste aparelho precisa de conexão. Confira a rede e tente de novo.'],
  servico: ['Nenhum serviço de voz respondeu', 'Instale ou atualize o app Reconhecimento e síntese de fala do Google na Play Store e tente de novo.'],
  ocupado: ['O microfone está ocupado', 'Outro app está usando o microfone, como uma ligação ou gravação. Feche e tente de novo.'],
  sem: ['Aqui quem transcreve é o sistema', 'Este programa não recebe a fala direto, mas o ditado do sistema escreve em qualquer campo do Lunário.'],
}
const PLANO_B = () => noPc() ? 'No Windows: toque no campo e aperte a tecla Windows junto com H.' : 'Também dá para tocar no campo e usar o microfone do teclado.'

/** Escreve falando. Quem transcreve é o serviço de voz do aparelho; o app só recebe o texto. */
export function Microfone({ aoTexto, dica = 'Pode falar', nome = 'Escrever falando', longo }: { aoTexto: (t: string) => void; dica?: string; nome?: string; /** segue ouvindo até tocar em Pronto */ longo?: boolean }) {
  const [aberto, setA] = useState(false)
  return <><button type="button" className="icone microfone" aria-label={nome} title={nome} onClick={() => setA(true)}><Mic size={20} /></button>
    {aberto && createPortal(<Ouvindo dica={dica} longo={!!longo} aoFechar={t => { setA(false); if (t) aoTexto(t) }} />, document.body)}</>
}
function Ouvindo({ dica, longo, aoFechar }: { dica: string; longo: boolean; aoFechar: (t?: string) => void }) {
  const [o, setO] = useState<Ouvido>({ estado: 'abrindo', texto: '', nivel: 0 }), [vez, setV] = useState(0), s = useRef<Sessao>(), f = useRef(aoFechar), lendo = useLeitura()?.tocando, c = useEstado().config, t = useTema(); f.current = aoFechar
  // a leitura em voz alta entraria no que está sendo ditado
  const calar = useRef(lendo); useEffect(() => { if (calar.current) pausar() }, [])
  useEffect(() => { setO({ estado: 'abrindo', texto: '', nivel: 0 }); const x = s.current = escutar({ longo, dica }, y => { setO(y); if (y.estado === 'fim' && y.texto) f.current(y.texto) }); return () => x.cancelar() }, [vez, longo, dica])
  const ajuda = o.estado === 'falha' ? AJUDA[o.falha ?? 'servico'] : undefined, nada = o.estado === 'fim' && !o.texto
  const titulo = ajuda?.[0] ?? (nada ? 'Não ouvi nada' : o.estado === 'abrindo' ? 'Abrindo o microfone' : o.estado === 'terminando' ? 'Terminando' : 'Ouvindo')
  return <Folha titulo={titulo} classe="folha-voz" aoFechar={() => f.current()} rodape={ajuda || nada
    ? <><button type="button" className="botao-2" onClick={() => f.current()}>Fechar</button>{o.falha === 'negado' && nativo && <button type="button" className="botao-2" onClick={abrirPermissoes}><Settings size={18} />Abrir permissões</button>}{o.falha !== 'sem' && <button type="button" className="botao" onClick={() => setV(v => v + 1)}><RotateCcw size={18} />Tentar de novo</button>}</>
    : <><button type="button" className="botao-2" onClick={() => f.current()}>Cancelar</button><button type="button" className="botao" disabled={o.estado === 'terminando'} onClick={() => s.current?.pronto()}>Pronto</button></>}>
    <div className={`ouvindo ouvindo-${o.estado}`}>
      <span className="ouvindo-luma" style={{ '--n': o.nivel } as React.CSSProperties}><Luma humor={ajuda || nada ? 'sono' : 'animada'} roupa={roupaHoje(c, t.roupa, hoje())} tamanho={84} nome={c.nomeLuma} /></span>
      <p className={o.texto ? 'ouvindo-texto' : 'ouvindo-dica'} aria-live="polite">{o.texto || (ajuda ? ajuda[1] : nada ? 'Fale um pouco mais perto do aparelho, logo depois do sinal.' : dica)}</p>
      {(ajuda || nada) && <p className="nota-p">{PLANO_B()}</p>}
      {!ajuda && !nada && longo && <p className="nota-p">Pode fazer pausas. Toque em Pronto quando acabar.</p>}
    </div>
  </Folha>
}
