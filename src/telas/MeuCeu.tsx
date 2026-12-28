import { Constelacao } from '../pecas/Constelacao'
import { Titulo } from '../pecas/Ui'
import { desenhoDe } from '../dados/constelacoes'
import { NOMES, PARTES, progresso } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export function MeuCeu() {
  const e = useEstado()
  return <><Titulo volta="hoje" sub="Cada tópico concluído acende estrelas. O desenho só ganha nome quando fecha.">Meu céu</Titulo>
    {PARTES.map(p => <section key={p.id} className="secao"><header><h2>{NOMES[p.id]}</h2></header><ul className="meu-ceu">{p.modulos.map(m => { const { feitos, total } = progresso(e, m); return <li key={m.id}><Constelacao m={m} tamanho={104} /><b>{total && feitos === total ? desenhoDe(m.id).nome : m.nome}</b></li> })}</ul></section>)}</>
}
