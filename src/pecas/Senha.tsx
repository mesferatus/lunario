import { useEffect, useState } from 'react'
import { digital, temDigital } from '../lib/nativo'
import { criarSenha, mudarTrava, tirarSenha, trancarAgora, useTrava, type Escopo } from '../lib/trava'
import { Tranca, useTrancado } from './Tranca'
import { Abas, avisar, Campo, Chave, Folha, Secao } from './Ui'

function Criar({ aoFechar }: { aoFechar: () => void }) {
  const [a, setA] = useState(''), [b, setB] = useState(''), [codigo, setC] = useState(''), [escopo, setE] = useState<Escopo>('corpo')
  const criar = async () => { if (!/^\d{4,8}$/.test(a)) return avisar('Use de 4 a 8 números.'); if (a !== b) return avisar('As duas não são iguais.'); setC(await criarSenha(a, escopo)) }
  if (codigo) return <Folha titulo="Guarde este código" aoFechar={aoFechar}><p className="codigo-volta" data-testid="codigo">{codigo}</p><p>Se esquecer a senha, só ele abre o app sem apagar nada. Tire um print ou anote fora deste aparelho. Ele não aparece de novo.</p><button type="button" className="botao cheio" onClick={aoFechar}>Já guardei</button></Folha>
  return <Folha titulo="Criar senha" aoFechar={aoFechar}><form className="coluna" onSubmit={x => { x.preventDefault(); void criar() }}><Abas nome="O que proteger" atual={escopo} aoMudar={k => setE(k as Escopo)} itens={[['corpo', 'Só corpo e ciclo'], ['app', 'O app inteiro']]} /><Campo nome="Senha, de 4 a 8 números"><input type="password" inputMode="numeric" autoComplete="new-password" value={a} onChange={x => setA(x.target.value)} /></Campo><Campo nome="De novo"><input type="password" inputMode="numeric" autoComplete="new-password" value={b} onChange={x => setB(x.target.value)} /></Campo><button className="botao cheio">Criar</button></form></Folha>
}
export function Senha() {
  const { f } = useTrava(), fechado = useTrancado('corpo'), [cria, setCria] = useState(false), [tem, setTem] = useState(false)
  useEffect(() => { void temDigital().then(setTem) }, [])
  return <Secao titulo="Senha" id="senha">{!f ? <><p>Protege o app inteiro ou só peso, medidas, fotos do corpo e ciclo. Tranca sozinha depois de 1 minuto fora.</p><button type="button" className="botao-2" onClick={() => setCria(true)}>Criar senha</button></> : fechado ? <Tranca /> : <><Abas nome="O que proteger" atual={f.escopo} aoMudar={k => void mudarTrava({ escopo: k as Escopo })} itens={[['corpo', 'Só corpo e ciclo'], ['app', 'O app inteiro']]} />
    {tem && <Chave nome="Abrir com a digital" on={f.digital} aoMudar={v => void (async () => { if (!v || await digital()) await mudarTrava({ digital: v }) })()} />}
    <div className="linha-botoes"><button type="button" className="botao-2" onClick={trancarAgora}>Trancar agora</button><button type="button" className="texto-botao" onClick={() => void tirarSenha().then(() => avisar('Senha tirada.'))}>Tirar a senha</button></div></>}
    <p className="nota-p">A senha esconde as telas neste aparelho. Os arquivos de backup não têm senha, então não compartilhe.</p>{cria && <Criar aoFechar={() => setCria(false)} />}</Secao>
}
