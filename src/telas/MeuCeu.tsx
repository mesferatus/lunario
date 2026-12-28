import { Constelacao } from '../pecas/Constelacao'
import { SecaoQueAbre, Titulo } from '../pecas/Ui'
import { desenhoDe } from '../dados/constelacoes'
import { NOMES, PARTES, progresso } from '../lib/conteudo'
import { useEstado } from '../lib/estado'

export function MeuCeu() {
  const e = useEstado()
  return <><Titulo sub="Cada tópico concluído acende estrelas. O desenho só ganha nome quando fecha.">Meu céu</Titulo>
    {PARTES.map((p, i) => { const acesas = p.modulos.filter(m => { const { feitos, total } = progresso(e, m); return total && feitos === total }).length; return <SecaoQueAbre key={p.id} titulo={NOMES[p.id]} resumo={`${acesas} de ${p.modulos.length} constelações completas`} aberta={!i}><ul className="meu-ceu">{p.modulos.map(m => { const { feitos, total } = progresso(e, m); return <li key={m.id}><Constelacao m={m} tamanho={104} /><b>{total && feitos === total ? desenhoDe(m.id).nome : m.nome}</b></li> })}</ul></SecaoQueAbre> })}</>
}
