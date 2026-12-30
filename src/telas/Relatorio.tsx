import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Protegido } from '../pecas/Tranca'
import { Chave, mostra } from '../pecas/Ui'
import { litros, mesMais, reais } from '../lib/bem'
import { duracao, extenso, hoje, mesAno } from '../lib/datas'
import { useEstado } from '../lib/estado'
import { imprimir } from '../lib/nativo'
import { resumoMes } from '../lib/relatorio'
import { trocar, voltar } from '../lib/rota'
import { TOPICOS } from '../lib/conteudo'

const um = (n: number, s: string, p: string) => `${n} ${n === 1 ? s : p}`
/** O mês em uma folha, para guardar ou imprimir. Saúde e gastos só entram se a pessoa ligar, e a escolha não fica guardada. */
export function Relatorio({ mes: pedido }: { mes?: string }) {
  const e = useEstado(), h = hoje(), atual = h.slice(0, 7), mes = pedido && /^\d{4}-\d{2}$/.test(pedido) && pedido <= atual ? pedido : atual, r = resumoMes(e, mes, h), [saude, setS] = useState(false), [din, setD] = useState(false), nome = mesAno(`${mes}-01`), vai = (n: number) => trocar(`relatorio/${mesMais(mes, n)}`), s = r.saude, nadaSaude = !s.sono && !s.humor && !s.sessoes && !s.agua && !s.prot
  const Linhas = ({ xs }: { xs: [string, string][] }) => <dl className="rel-linhas">{xs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  return <div className="leitura relatorio"><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => voltar('hoje')}>Voltar</button><button type="button" className="botao" onClick={() => imprimir(`Lunário, ${nome}`)}>Salvar em PDF</button></div>
    <div className="mes-topo sem-papel"><button type="button" className="icone" aria-label="Mês anterior" onClick={() => vai(-1)}><ChevronLeft size={22} /></button><b>{nome}</b><button type="button" className="icone" aria-label="Próximo mês" disabled={mes >= atual} onClick={() => vai(1)}><ChevronRight size={22} /></button></div>
    <div className="sem-papel"><Chave nome="Incluir saúde" sub="Sono, humor, cardio, água e proteína" on={saude} aoMudar={setS} /><Chave nome="Incluir gastos" sub="Total e tipos, sem a lista" on={din} aoMudar={setD} /></div>
    <h1>Relatório de {nome}</h1>{mes === atual && <p className="nota-p">Até {extenso(h)}.</p>}
    <section><h2>Rotina</h2><Linhas xs={[['Blocos feitos', r.total ? `${r.feitos} de ${r.total}, ${Math.round(r.feitos / r.total * 100)}%` : 'a rotina ainda não tinha começado'], ['Pendências resolvidas', String(r.pend)], ['Treinos', String(r.treinos)], ...(r.passos ? [['Passos das metas', String(r.passos)] as [string, string]] : []), ...(r.melhor ? [['Dia mais cheio', `${extenso(r.melhor.d)}, ${r.melhor.feitos} de ${r.melhor.total}`] as [string, string]] : [])]} />
      {r.total > 0 && <ol className="rel-dias" aria-label="Cada dia do mês">{r.rotina.map(x => <li key={x.d}><span className="so-leitor">{extenso(x.d)}: {x.feitos} de {x.total}</span><i aria-hidden="true"><b style={{ height: `${x.total ? x.feitos / x.total * 100 : 0}%` }} /></i>{[1, 10, 20, 30].includes(+x.d.slice(8)) && <small aria-hidden="true">{+x.d.slice(8)}</small>}</li>)}</ol>}</section>
    <section><h2>Estudos</h2><Linhas xs={[['ITA', duracao(r.ita)], ...(r.cursos ? [['Foco nos cursos', duracao(r.cursos)] as [string, string]] : []), ...(r.facul ? [['Foco na faculdade', duracao(r.facul)] as [string, string]] : []), ...(r.questoes ? [['Questões de prova', `${r.certas} certas de ${r.questoes}`] as [string, string]] : []), ['Aulas concluídas', String(r.topicos.length)]]} />{r.topicos.length > 0 && <ul>{r.topicos.map(t => <li key={t}>{TOPICOS.get(t)?.t.nome ?? t}</li>)}</ul>}</section>
    {r.fechos.length > 0 && <section><h2>O que você escreveu nas semanas</h2>{r.fechos.map(([d, f]) => <div key={d} className="rel-fecho"><h3>Semana de {extenso(d)}</h3>{f.bom && <p><b>De bom:</b> {f.bom}</p>}{f.mudar && <p><b>Para ajustar:</b> {f.mudar}</p>}</div>)}</section>}
    {saude && <Protegido parte="corpo"><section><h2>Saúde</h2>{nadaSaude ? <p>Nada anotado neste mês.</p> : <Linhas xs={[...(s.sono ? [['Sono', `${mostra(s.sono.m)} de 5, em ${um(s.sono.n, 'dia', 'dias')}`]] : []), ...(s.humor ? [['Humor', `${mostra(s.humor.m)} de 5, em ${um(s.humor.n, 'dia', 'dias')}`]] : []), ...(s.sessoes ? [['Cardio', `${duracao(s.cardio)} em ${um(s.sessoes, 'sessão', 'sessões')}`]] : []), ...(s.agua ? [['Água por dia', `${litros(Math.round(s.agua.m))}, em ${um(s.agua.n, 'dia anotado', 'dias anotados')}`]] : []), ...(s.prot ? [['Proteína por dia', `${mostra(s.prot.m, 0)} g, em ${um(s.prot.n, 'dia anotado', 'dias anotados')}`]] : [])] as [string, string][]} />}</section></Protegido>}
    {din && <section><h2>Gastos</h2><Linhas xs={[['Total', reais(r.gastos.total)], ...(r.gastos.antes ? [['No mês anterior', reais(r.gastos.antes)] as [string, string]] : []), ...r.gastos.tipos.map(t => [t.n, reais(t.v)] as [string, string])]} /></section>}
  </div>
}
