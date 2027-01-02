import { ALargeSmall, Check, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { hoje } from '../lib/datas'
import { marcar, mudar, useEstado } from '../lib/estado'
import { imprimir } from '../lib/nativo'
import { ir } from '../lib/rota'
import { useLista } from '../lib/temas'
import { Abas, Poucos, SecaoQueAbre, Titulo, Vazio } from '../pecas/Ui'
import { LETRAS, Nota } from './Topico'

interface Resumo { id: string; nome: string; parte: string; modulo?: string; md: string }
interface Leitura { id: string; grupo: string; titulo: string; autores?: string; ano?: number; link: string; idioma: string; resumo: string; porque: string }

export function ListaResumos({ parte }: { parte: string }) {
  const rs = useLista<Resumo>('resumos')?.filter(r => r.parte === parte); if (!rs?.length) return null
  return <SecaoQueAbre titulo="Resumos de uma página" guarda="resumos" resumo={`${rs.length} folhas, para a véspera`}><p className="nota-p">Só o que não dá para esquecer, para a véspera ou para imprimir.</p><Poucos nome="resumos" classe="questoes" n={5} itens={rs.map(r => <li key={r.id}><button type="button" className="questao-linha" onClick={() => ir(`resumo/${r.id}`)}><span aria-hidden="true" className="questao-n">{r.modulo?.split('-')[1] ?? '·'}</span><span><b>{r.nome}</b></span><ChevronRight size={18} aria-hidden="true" /></button></li>)} /></SecaoQueAbre>
}
export function TelaResumo({ id }: { id: string }) {
  const e = useEstado(), rs = useLista<Resumo>('resumos'), r = rs?.find(x => x.id === id)
  if (!rs) return <><Titulo volta="ita/apostilas">Resumo</Titulo><p className="nota-p">Abrindo o resumo…</p></>
  if (!r) return <Vazio acao={<button type="button" className="botao" onClick={() => ir('ita/apostilas')}>Ver as apostilas</button>}>Este resumo saiu do conteúdo.</Vazio>
  return <div className="leitura" style={{ ['--letra' as string]: e.config.letra }}><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => ir('ita/apostilas')}>Voltar</button><button type="button" className="icone" aria-label="Mudar o tamanho da letra" onClick={() => mudar(x => { x.config.letra = LETRAS[(LETRAS.indexOf(x.config.letra) + 1) % LETRAS.length] ?? 1 })}><ALargeSmall size={24} /></button><button type="button" className="botao" onClick={() => imprimir(`Resumo: ${r.nome}`)}>Salvar em PDF</button></div><h1>{r.nome}</h1><Nota md={r.md} corrida /></div>
}
/** Leituras do setor aeroespacial, para a pesquisa e para o inglês. */
export function Leituras() {
  const e = useEstado(), xs = useLista<Leitura>('leituras'), [g, setG] = useState('')
  if (!xs) return <p className="nota-p">Abrindo as leituras…</p>
  if (!xs.length) return <Vazio>As leituras chegam na próxima atualização.</Vazio>
  const grupos = [...new Set(xs.map(x => x.grupo))], lida = (x: Leitura) => !!e.checks[`leitura:${x.id}`], prox = xs.find(x => !lida(x)), n = xs.filter(lida).length
  return <>{prox && <section className="continuar"><div><p>Próxima leitura</p><h2>{prox.titulo}</h2><p>{n} de {xs.length} lidas</p></div><a className="botao" href={prox.link} target="_blank" rel="noopener noreferrer">Abrir</a></section>}
    <Abas nome="Assunto" atual={g} aoMudar={setG} itens={[['', 'Todas'], ...grupos.map(x => [x, x] as [string, string])]} />
    <Poucos key={g} nome="leituras" lista={false} classe="pilha" n={6} itens={xs.filter(x => !g || x.grupo === g).map(x => <details key={x.id} className={`modulo leitura-item${lida(x) ? ' feito' : ''}`}><summary>{lida(x) && <Check size={19} aria-label="Lida" />}<span><b lang={x.idioma === 'en' ? 'en' : undefined}>{x.titulo}</b><small>{[x.autores, x.ano, x.idioma === 'en' ? 'em inglês' : 'em português'].filter(Boolean).join(' · ')}</small></span><ChevronDown size={20} aria-hidden="true" /></summary><p>{x.resumo}</p><p className="nota-p">{x.porque}</p><div className="par"><button type="button" className="botao-2" aria-pressed={lida(x)} onClick={() => marcar(`leitura:${x.id}`, hoje())}>{lida(x) ? 'Marcar como não lida' : 'Já li'}</button><a className="botao" href={x.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Abrir</a></div></details>)} /></>
}
