import { ArrowUp, NotebookPen } from 'lucide-react'
import { useState } from 'react'
import { Abas, AbasEstudo, avisar, Secao, SecaoQueAbre, Titulo } from '../pecas/Ui'
import { AVULSO, continuar, ESTUDOS, NOMES, partesNaOrdem, previsao, progresso } from '../lib/conteudo'
import { Semanas } from '../pecas/Grafico'
import { hoje, mais, mesAno, segunda } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { ir } from '../lib/rota'
import { ListaLinks, TextoELinks } from '../pecas/Links'
import { Texto } from '../lib/texto'
import { CartaoModulo } from './Ita'
import { ListaApostilas } from './Apostila'
import { APOSTILAS } from '../lib/provas'

const LIVROS = AVULSO.biblioteca.split('\n').flatMap(l => { const m = l.match(/^- \*\*(.+?):\*\* (.+)$/); return m ? m[2].split(' · ').map(x => { const i = x.lastIndexOf('http'); return { grupo: m[1], nome: x.slice(0, i).trim(), link: x.slice(i).trim() } }) : [] })
const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function Horas({ children }: { children?: React.ReactNode }) {
  const e = useEstado(), seg = segunda(hoje()), areas = ['ita', 'estudos', 'facul'] as const, itens = Array.from({ length: 8 }, (_, i) => mais(seg, (i - 7) * 7)).map(d => ({ data: d, v: areas.map(a => e.tempo.filter(t => t.area === a && segunda(t.data) === d).reduce((s, t) => s + t.min, 0)) }))
  return <SecaoQueAbre titulo="Seu ritmo" guarda="ritmo" resumo="Horas por semana e quando você termina">{itens.some(i => i.v.some(Boolean)) ? <Semanas nome="Horas de estudo por semana" itens={itens} partes={['ITA', 'Cursos', 'Faculdade']} /> : <p className="nota-p">Cada foco que você termina entra neste gráfico. Comece pelo + ou pelo relógio de uma aula.</p>}{children}</SecaoQueAbre>
}
export function Estudos() {
  const e = useEstado(), [filtro, setF] = useState('tudo'), [q, setQ] = useState(''), c = continuar(e), p = previsao(e), ps = partesNaOrdem(e).filter(x => filtro === 'tudo' || x.id === filtro), achados = LIVROS.filter(l => !q.trim() || limpo(`${l.nome} ${l.grupo}`).includes(limpo(q.trim()))), grupos = [...new Set(achados.map(l => l.grupo))]
  const subir = (id: string) => { mudar(x => { const o = partesNaOrdem(e).map(y => y.id), i = o.indexOf(id); [o[i - 1], o[i]] = [o[i], o[i - 1]]; x.config.ordem = o }); avisar('Ordem trocada.') }
  return <><Titulo abas={<AbasEstudo atual="estudos" />} sub={`${ESTUDOS.reduce((s, x) => s + x.modulos.length, 0)} módulos numa lista só`}>Estudos</Titulo>
    {c && <section className="continuar"><div><p>Continuar de onde parei</p><h2>{c.t.nome}</h2><p>{NOMES[c.p.id]} · {c.m.nome}</p></div><button type="button" className="botao" onClick={() => ir(`topico/${c.t.id}`)}>Continuar</button></section>}
    <button type="button" className="botao-2 cheio" onClick={() => ir('caderno')}><NotebookPen size={18} />Meu caderno: grifos, dúvidas e cartões</button>
    <Abas nome="Filtrar por parte" atual={filtro} aoMudar={setF} itens={[['tudo', 'Tudo'], ...partesNaOrdem(e).map(x => [x.id, NOMES[x.id]] as [string, string])]} />
    {ps.map((x, i) => { const dentro = <>{x.id === 'blue' && <p className="aviso-uso">Pratique só em máquinas suas, laboratórios e ambientes autorizados.</p>}{APOSTILAS.some(a => a.parte === x.id) && <details className="dobra"><summary>Apostilas de {NOMES[x.id]}</summary><ListaApostilas parte={x.id} /></details>}{x.modulos.map(m => <CartaoModulo key={m.id} m={m} />)}{x.intro && <details className="dobra"><summary>Cursos que reforçam esta parte</summary><TextoELinks md={x.intro} /></details>}</>, f = x.modulos.reduce((s, m) => { const p = progresso(e, m); return [s[0] + p.feitos, s[1] + p.total] }, [0, 0])
      return filtro === 'tudo' ? <SecaoQueAbre key={x.id} titulo={NOMES[x.id]} resumo={`${x.modulos.length} módulos · ${f[0]} de ${f[1]} tópicos`}>{dentro}{i > 0 && <button type="button" className="texto-botao" onClick={() => subir(x.id)}><ArrowUp size={18} />Estudar {NOMES[x.id]} antes</button>}</SecaoQueAbre> : <Secao key={x.id} titulo={NOMES[x.id]}>{dentro}</Secao> })}
    <Horas>{p.falta > 0 && <p className="nota-p">Faltam cerca de {p.falta}h. {p.real ? `No seu ritmo das últimas 4 semanas (${p.ritmo.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}h por semana)` : 'Com 1h30 por semana até a prova do ITA e 8h depois'}, isso leva até {mesAno(p.fim)}, mais ou menos.</p>}</Horas>
    <SecaoQueAbre titulo="Biblioteca" resumo={`${LIVROS.length} links para consulta`}><input type="search" className="busca" placeholder="Buscar na biblioteca" aria-label="Buscar na biblioteca" value={q} onChange={x => setQ(x.target.value)} />
      {grupos.map(g => <details key={`${g}${!!q.trim()}`} className="dobra" open={!!q.trim() || undefined}><summary>{g}</summary><ListaLinks itens={achados.filter(l => l.grupo === g).map(l => ({ nome: l.nome, url: l.link }))} /></details>)}</SecaoQueAbre>
    <SecaoQueAbre titulo="Sobre esta seleção" resumo="Como os cursos foram escolhidos"><Texto md={AVULSO.estudos} /></SecaoQueAbre></>
}
