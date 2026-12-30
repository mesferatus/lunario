import { Copy, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { nomeDoLugar, porLugar, textoDasDuvidas, textoDosGrifos } from '../lib/caderno'
import { TOPICOS } from '../lib/conteudo'
import { curta, hoje } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { imprimir, mandarTexto } from '../lib/nativo'
import { ir, trocar } from '../lib/rota'
import type { Duvida } from '../lib/tipos'
import { EscreverCartao, EscreverDuvida } from '../pecas/Caderno'
import { Foto } from '../pecas/Fotos'
import { Abas, avisar, Campo, Folha, Marca, Poucos, Secao, SecaoQueAbre, Titulo, Vazio } from '../pecas/Ui'

const mandar = async (titulo: string, texto: string) => { if (await mandarTexto(titulo, texto) === 'copiado') avisar('Copiado. É só colar na conversa.') }
export function Caderno({ aba = 'grifos' }: { aba?: string }) {
  return <><Titulo volta="estudos" sub="O que você marcou nas aulas, apostilas e provas">Meu caderno</Titulo>
    <Abas nome="Partes do caderno" atual={aba} aoMudar={k => trocar(`caderno/${k}`)} itens={[['grifos', 'Grifos'], ['duvidas', 'Dúvidas'], ['cartoes', 'Cartões']]} />
    {aba === 'duvidas' ? <Duvidas /> : aba === 'cartoes' ? <MeusCartoes /> : <Grifos />}</>
}
function Grifos() {
  const e = useEstado(), [folha, setF] = useState(false), gs = porLugar(e.grifos)
  if (!gs.length) return <Vazio>Numa aula, apostila ou resolução, segure o dedo no texto, escolha o trecho e toque em Grifar. Tudo o que grifar vira um resumo aqui.</Vazio>
  if (folha) return <div className="leitura"><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => setF(false)}>Voltar</button><button type="button" className="botao" onClick={() => imprimir('Meus grifos')}>Salvar em PDF</button></div><h1>Meus grifos</h1>{gs.map(([o, xs]) => <section key={o} className="nota"><h2>{nomeDoLugar(o)}</h2><ul>{xs.map(x => <li key={x.id}>{x.texto}</li>)}</ul></section>)}</div>
  return <><div className="par"><button type="button" className="botao-2" onClick={() => void mandar('Meus grifos', textoDosGrifos(e.grifos))}><Copy size={17} />Mandar</button><button type="button" className="botao" onClick={() => { setF(true); scrollTo(0, 0) }}>Ver como resumo</button></div>
    <Poucos nome="lugares com grifos" lista={false} classe="pilha" n={6} itens={gs.map(([o, xs], i) => <SecaoQueAbre key={o} titulo={nomeDoLugar(o)} resumo={xs.length === 1 ? '1 grifo' : `${xs.length} grifos`} aberta={!i}><ul className="grifos">{xs.map(x => <li key={x.id}><q>{x.texto}</q><button type="button" className="icone" aria-label={`Tirar o grifo: ${x.texto.slice(0, 40)}`} onClick={() => { mudar(y => { y.grifos = y.grifos.filter(g => g.id !== x.id) }); avisar('Grifo tirado.', () => mudar(y => { y.grifos.push(x) })) }}><Trash2 size={17} /></button></li>)}</ul><button type="button" className="texto-botao" onClick={() => ir(o)}>Abrir</button></SecaoQueAbre>)} /></>
}
function Duvidas() {
  const e = useEstado(), [nova, setN] = useState(false), [ed, setEd] = useState(''), [resp, setR] = useState<Duvida | null>(null), abertas = e.duvidas.filter(d => !d.resolvida), ok = e.duvidas.filter(d => d.resolvida)
  const linha = (d: Duvida) => <li key={d.id} className={d.resolvida ? 'feito' : undefined}><Marca nome={`Resolvida: ${d.texto.slice(0, 60)}`} feito={!!d.resolvida} aoMudar={() => { if (d.resolvida) mudar(x => { delete x.duvidas.find(y => y.id === d.id)!.resolvida }); else setR(d) }} /><span className="item-texto duvida">{d.texto}<small>{[d.onde && nomeDoLugar(d.onde), curta(d.data)].filter(Boolean).join(' · ')}</small>{d.resposta && <em>{d.resposta}</em>}{d.foto && <Foto id={d.foto} nome="Foto da conta" />}</span><button type="button" className="icone" aria-label="Mudar a dúvida" onClick={() => setEd(d.id)}><Pencil size={17} /></button></li>
  return <><button type="button" className="botao-2 cheio" onClick={() => setN(true)}><Plus size={18} />Nova dúvida</button>
    {abertas.length > 0 ? <Secao titulo="Para o professor"><ul className="itens">{abertas.map(linha)}</ul><button type="button" className="botao cheio" onClick={() => void mandar('Dúvidas para o professor', textoDasDuvidas(abertas))}>Mandar a lista</button>{abertas.some(d => d.foto) && <p className="nota-p">A lista vai como texto. As fotos você abre aqui e manda separado.</p>}</Secao> : <Vazio>{ok.length ? 'Nenhuma dúvida aberta.' : 'As dúvidas que você anotar nas aulas e nas questões ficam aqui, prontas para mandar de uma vez.'}</Vazio>}
    {ok.length > 0 && <SecaoQueAbre titulo="Resolvidas" resumo={String(ok.length)}><ul className="itens">{ok.map(linha)}</ul></SecaoQueAbre>}
    {nova && <EscreverDuvida aoFechar={() => setN(false)} />}{ed && <EscreverDuvida id={ed} aoFechar={() => setEd('')} />}
    {resp && <Folha titulo="Dúvida resolvida" aoFechar={() => setR(null)}><form onSubmit={x => { x.preventDefault(); const t = String(new FormData(x.currentTarget).get('t') ?? '').trim(); mudar(y => { const d = y.duvidas.find(z => z.id === resp.id); if (d) { d.resolvida = hoje(); if (t) d.resposta = t; else delete d.resposta } }); setR(null); avisar('Boa! Uma dúvida a menos.') }}><Campo nome="O que você aprendeu, se quiser anotar"><textarea name="t" rows={4} autoFocus defaultValue={resp.resposta} /></Campo><button className="botao cheio">Marcar como resolvida</button></form></Folha>}</>
}
function MeusCartoes() {
  const e = useEstado(), xs = Object.entries(e.meusCartoes).filter(([, c]) => c.length), [ed, setEd] = useState<[string, string] | null>(null)
  if (!xs.length) return <Vazio>Em qualquer aula, na parte Cartões, dá para criar os seus. Também dá para escolher um trecho da anotação e tocar em Cartão.</Vazio>
  return <><p className="nota-p">Eles aparecem junto com os cartões da aula e voltam na revisão.</p>{xs.map(([t, cs]) => <SecaoQueAbre key={t} titulo={TOPICOS.get(t)?.t.nome ?? 'Aula que saiu do conteúdo'} resumo={cs.length === 1 ? '1 cartão' : `${cs.length} cartões`}><ul className="itens">{cs.map(c => <li key={c.id}><button type="button" className="item-texto" onClick={() => setEd([t, c.id])}>{c.f}<small>{c.v}</small></button></li>)}</ul></SecaoQueAbre>)}{ed && <EscreverCartao topico={ed[0]} id={ed[1]} aoFechar={() => setEd(null)} />}</>
}
