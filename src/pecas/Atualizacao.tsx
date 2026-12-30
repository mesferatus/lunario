import { X } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { achadoAgora, aplicar, assinarVersao, FONTE, ligarSozinha, nomeDa, procurar, seAtualiza, sozinha, VERSAO, type Achado } from '../lib/versao'
import { abrirNovidades } from './Novidades'
import { avisar, Chave, Secao } from './Ui'

const useAchado = () => useSyncExternalStore(assinarVersao, achadoAgora)
const trocar = async () => { if (!await aplicar()) avisar('Não consegui trocar agora. Procure de novo em Ajustes.') }
const Botao = ({ a, classe }: { a: Achado; classe: string }) => a.r === 'pronta' ? <button type="button" className={classe} onClick={() => void trocar()}>Usar agora</button>
  : a.r === 'apk' ? <a className={classe} href={`${FONTE}Lunario.apk`} target="_blank" rel="noopener noreferrer">Instalar</a> : null

/** aviso acima da navegação quando existe versão nova */
export function FaixaVersao() {
  const a = useAchado(), [fechei, setF] = useState(0)
  if (!a || !('v' in a) || a.v === fechei) return null
  return <div className="faixa-foco faixa-versao" role="status"><span><b>Versão {nomeDa(a.v)}</b> {a.r === 'pronta' ? 'pronta. Seus dados continuam.' : 'para instalar por cima.'}</span><Botao a={a} classe="texto-botao" /><button type="button" className="icone" aria-label="Deixar para depois" onClick={() => setF(a.v)}><X size={19} /></button></div>
}

export function Atualizacao() {
  const a = useAchado(), [indo, setI] = useState(false), [auto, setAuto] = useState(sozinha)
  return <Secao titulo="Versão" id="versao"><p>Lunário {VERSAO}</p><button type="button" className="botao-2" onClick={abrirNovidades}>O que mudou</button>
    {seAtualiza ? <><Chave nome="Atualizar sozinho" sub="Baixa a versão nova e troca quando você sai do app" on={auto} aoMudar={v => { ligarSozinha(v); setAuto(v) }} />
      <div className="linha-botoes">{a && 'v' in a && !indo ? <Botao a={a} classe="botao" /> : <button type="button" className="botao-2" disabled={indo} onClick={() => { setI(true); void procurar().finally(() => setI(false)) }}>Procurar versão nova</button>}</div>
      <p role="status" className="nota-p">{indo ? 'Procurando…' : !a ? '' : a.r === 'pronta' ? `A versão ${nomeDa(a.v)} já foi baixada. Nada do que você marcou se perde.` : a.r === 'apk' ? `A versão ${nomeDa(a.v)} precisa ser instalada por cima. Não desinstale a atual: assim nada se perde.` : a.r === 'atual' ? 'Você já está na versão mais nova.' : 'Não consegui conferir agora. Tente com internet.'}</p></>
      : <p className="nota-p">No navegador, a versão nova entra quando você abre a página de novo.</p>}</Secao>
}
