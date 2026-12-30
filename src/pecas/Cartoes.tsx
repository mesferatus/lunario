import { useState } from 'react'
import { CARTOES, EXERCICIOS, TOPICOS, type Cartao } from '../lib/conteudo'
import { acharQuestao, nomeDaQuestao, useProvas } from '../lib/provas'
import { usePalavras } from '../lib/temas'
import { linha } from '../lib/texto'
import { mudar, useEstado } from '../lib/estado'
import { ESCADA, responder } from '../lib/revisao'
import { hoje } from '../lib/datas'
import { vibrar } from '../lib/nativo'
import { ir } from '../lib/rota'

export function CartaoVirar({ frente, verso, aoResponder, rotulo, exemplo }: { frente: string; verso: string; /** a palavra numa frase: na língua dela de um lado, traduzida do outro */ exemplo?: [string, string]; aoResponder: (lembrei: boolean) => void; rotulo?: string }) {
  const [virado, setV] = useState(false)
  return <div className="cartao-area">
    <button type="button" className={`cartao${virado ? ' virado' : ''}`} onClick={() => { setV(v => !v); vibrar(8) }} aria-label={virado ? 'Ver a pergunta' : 'Virar o cartão'}>
      <span className="cartao-lado frente" aria-hidden={virado}><small>{rotulo ?? 'Pergunta'}</small><b>{linha(frente)}</b>{exemplo && <q>{linha(exemplo[0])}</q>}<i>toque para virar</i></span>
      <span className="cartao-lado verso" aria-hidden={!virado}><small>Resposta</small><b>{linha(verso)}</b>{exemplo && <q>{linha(exemplo[1])}</q>}</span>
    </button>
    <div className="par" data-visivel={virado}><button type="button" className="botao-2" disabled={!virado} onClick={() => aoResponder(false)}>Não lembrei</button><button type="button" className="botao" disabled={!virado} onClick={() => aoResponder(true)}>Lembrei</button></div>
  </div>
}
const volta = (n: number) => n === 1 ? 'amanhã' : `em ${n} dias`

export function Cartoes({ cartoes }: { cartoes: Cartao[] }) {
  const e = useEstado(), [i, setI] = useState(0), [certos, setC] = useState(0)
  if (i >= cartoes.length) return <div className="fim-cartoes"><p>{certos === cartoes.length ? 'Lembrou de todos!' : `Lembrou de ${certos} de ${cartoes.length}. O que faltou volta amanhã.`}</p><button type="button" className="botao-2" onClick={() => { setI(0); setC(0) }}>Ver de novo</button></div>
  const c = cartoes[i], r = e.revisao[c.id]
  return <div><CartaoVirar key={c.id + i} frente={c.f} verso={c.v} rotulo={`${i + 1} de ${cartoes.length}`} aoResponder={l => { mudar(x => responder(x, c.id, l, hoje(), false)); if (l) setC(n => n + 1); setI(n => n + 1) }} />
    <p className="nota-p">{r ? `Este cartão está marcado para voltar ${volta(ESCADA[r.passo])}.` : 'O que você responder aqui entra na revisão.'}</p></div>
}

/** a fila do dia: cartões e exercícios errados, misturados */
export function Revisao({ ids, aoFim, fim = 'Pronto, a revisão de hoje acabou.', solta }: { ids: string[]; aoFim: () => void; fim?: string; /** fora da fila do dia: não gasta o limite dela */ solta?: boolean }) {
  const [i, setI] = useState(0), id = ids[i], c = CARTOES.get(id), x = EXERCICIOS.get(id), daProva = id?.startsWith('prova:'), ps = useProvas(), palavras = usePalavras(), st = useEstado(), meu = id?.startsWith('meu:') ? Object.entries(st.meusCartoes).flatMap(([t, cs]) => cs.filter(y => y.id === id).map(y => ({ ...y, t })))[0] : undefined, w = id?.startsWith('ing:') ? palavras?.find(y => y.id === id) : undefined, q = daProva && ps ? acharQuestao(ps, id.slice(6)) : undefined
  if (i >= ids.length) return <div className="fim-cartoes"><p>{fim}</p><button type="button" className="botao" onClick={aoFim}>Fechar</button></div>
  if (daProva && !ps) return <p className="nota-p">Abrindo a questão…</p>
  if (id.startsWith('ing:') && !palavras) return <p className="nota-p">Abrindo o cartão…</p>
  const o = c ?? x, prox = (l: boolean) => { mudar(e => responder(e, id, l, hoje(), !solta)); setI(n => n + 1) }
  if (q) return <div><CartaoVirar key={id} rotulo={`${i + 1} de ${ids.length} · ${nomeDaQuestao(q)}`} frente={q.q.pede} verso={`${q.q.letra.toUpperCase()}. ${q.q.copiar.split('\n').join('; ')}`} aoResponder={prox} /><button type="button" className="texto-botao" onClick={() => { aoFim(); ir(`prova/${q.id}`) }}>Abrir a questão</button></div>
  if (w) return <div><CartaoVirar key={id} rotulo={`${i + 1} de ${ids.length} · inglês`} frente={w.termo} verso={w.pt} exemplo={[w.frase, w.frasePt]} aoResponder={prox} /></div>
  if (meu) return <div><CartaoVirar key={id} rotulo={`${i + 1} de ${ids.length} · meu cartão`} frente={meu.f} verso={meu.v} aoResponder={prox} />{TOPICOS.has(meu.t) && <button type="button" className="texto-botao" onClick={() => { aoFim(); ir(`topico/${meu.t}`) }}>Abrir o tópico</button>}</div>
  if (!o) return <div className="fim-cartoes"><p>Este cartão saiu do conteúdo.</p><button type="button" className="botao" onClick={() => { mudar(e => { delete e.revisao[id] }); setI(n => n + 1) }}>Próximo</button></div>
  return <div><CartaoVirar key={id} rotulo={`${i + 1} de ${ids.length} · ${o.t.nome}`} frente={c ? c.c.f : x!.x.p} verso={c ? c.c.v : x!.x.r ?? 'Confira com a sua resolução no tópico.'} aoResponder={prox} />
    <button type="button" className="texto-botao" onClick={() => { aoFim(); ir(`topico/${o.t.id}`) }}>Abrir o tópico</button></div>
}
