import { ExternalLink, Plus } from 'lucide-react'
import { useState } from 'react'
import { avisar, Campo, Folha, Marca, Secao, Vazio } from '../pecas/Ui'
import { marcar, mudar, novoId, useEstado } from '../lib/estado'
import { hoje } from '../lib/datas'
import { importar } from '../lib/backup'
import { linha, Texto } from '../lib/texto'

const CAMPOS = ['Referência completa e link', 'Em uma frase, com minhas palavras', 'Problema e pergunta', 'Método: dados, modelos, número de repetições', 'Principal resultado, com número e página', 'Limites que os autores admitem', 'Limites que eu vejo', 'Como uso na tese: contexto, método, comparação ou contraponto', 'Citação curta, com página', 'Próximo artigo que ele me indicou']
const COLUNAS = ['Artigo', 'Cenário', 'Tipo de ataque', 'Defesa', 'Modelos', 'Repetições', 'Métrica', 'Limite']

export const BotaoImportar = ({ nome }: { nome: string }) => <label className="botao">{nome}<input type="file" accept=".json,application/json" className="so-leitor" onChange={async x => { const f = x.target.files?.[0]; x.target.value = ''; if (!f) return; try { avisar(await importar(await f.text()) === 'particular' ? 'Conteúdo particular guardado neste aparelho.' : 'Backup restaurado.') } catch (z) { avisar((z as Error).message) } }} /></label>

/** O texto da pesquisa não fica no código: entra por um arquivo particular e mora só no aparelho. */
export function SecaoTese() {
  const e = useEstado(), t = e.tese, [ficha, setF] = useState<string | null>(null), [novo, setN] = useState(false), arts = [...(t?.artigos ?? []), ...e.artigosMeus], a = arts.find(x => x.id === ficha), grupos = [...new Set(arts.map(x => x.grupo))]
  return <>{!t && <Vazio acao={<BotaoImportar nome="Escolher o arquivo" />}>As leituras e a proposta da tese ficam fora do código, porque o repositório é público. Importe o arquivo lunario-particular.json uma vez para elas aparecerem aqui.</Vazio>}
    {t && <><div className="guias"><Texto md={t.intro} /></div><details className="dobra"><summary>Pergunta e lacuna</summary><Texto md={t.pergunta} /></details></>}
    <Secao titulo="Leituras" acao={<button type="button" className="texto-botao" onClick={() => setN(true)}><Plus size={18} />Novo artigo</button>}>
      {grupos.map(g => <div key={g}><h3>{g}</h3><ul className="itens">{arts.filter(x => x.grupo === g).map(x => <li key={x.id} className={e.checks[`artigo:${x.id}`] ? 'feito' : undefined}><Marca nome={`Li: ${x.titulo}`} feito={!!e.checks[`artigo:${x.id}`]} aoMudar={() => marcar(`artigo:${x.id}`, hoje())} /><button type="button" className="item-texto" onClick={() => setF(x.id)}>{x.titulo}<small>{x.autores}</small></button></li>)}</ul></div>)}
      {!arts.length && <p className="nota-p">Nenhum artigo ainda.</p>}</Secao>
    <Secao titulo="Matriz de comparação" acao={<button type="button" className="texto-botao" onClick={() => mudar(x => { x.matriz.push({ id: novoId() }) })}><Plus size={18} />Nova linha</button>}>
      {e.matriz.length ? <div className="tabela matriz" tabIndex={0} role="region" aria-label="Matriz de comparação"><table><thead><tr>{COLUNAS.map(c => <th key={c}>{c}</th>)}<th /></tr></thead><tbody>{e.matriz.map((l, i) => <tr key={l.id ?? i}>{COLUNAS.map(c => <td key={c}><textarea rows={2} aria-label={`${c}, linha ${i + 1}`} defaultValue={l[c]} onBlur={x => mudar(y => { y.matriz[i][c] = x.target.value })} /></td>)}<td><button type="button" className="texto-botao" onClick={() => { const antes = l; mudar(x => { x.matriz.splice(i, 1) }); avisar('Linha apagada.', () => mudar(x => { x.matriz.splice(i, 0, antes) })) }}>Tirar</button></td></tr>)}</tbody></table></div> : <p className="nota-p">Uma linha por artigo. É essa tabela que mostra a lacuna.</p>}</Secao>
    {t && <><Secao titulo="Checks da proposta"><ul className="itens">{t.checks.map(c => { const k = `tese:${c.id}`; return <li key={c.id} className={e.checks[k] ? 'feito' : undefined}><Marca nome={c.t} feito={!!e.checks[k]} aoMudar={() => marcar(k, hoje())} /><span className="item-texto">{linha(c.t)}</span></li> })}</ul></Secao>
      <details className="dobra"><summary>Como ler um artigo em três passadas</summary><Texto md={t.comoLer} /></details><details className="dobra"><summary>Notas para já começar entendendo</summary><Texto md={t.notas} /></details></>}
    {a && <Folha titulo={a.titulo} aoFechar={() => setF(null)} larga>{a.nota && <Texto md={a.nota} />}{a.link && <a className="botao-2" href={a.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} />Abrir o artigo</a>}<h3>Ficha de leitura</h3>{CAMPOS.map(c => <Campo key={c} nome={c}><textarea rows={2} defaultValue={e.fichas[a.id]?.[c]} onBlur={x => mudar(y => { (y.fichas[a.id] ??= {})[c] = x.target.value })} /></Campo>)}</Folha>}
    {novo && <Folha titulo="Novo artigo" aoFechar={() => setN(false)}><form onSubmit={x => { x.preventDefault(); const d = new FormData(x.currentTarget), v = (k: string) => String(d.get(k) ?? '').trim(), link = v('link'); mudar(y => { y.artigosMeus.push({ id: novoId(), grupo: 'Achados por mim', titulo: v('titulo'), autores: v('autores'), link: /^https?:\/\//.test(link) ? link : '', nota: '' }) }); setN(false) }}><Campo nome="Título"><input name="titulo" required /></Campo><Campo nome="Autores e ano"><input name="autores" /></Campo><Campo nome="Link"><input name="link" type="url" placeholder="https://" /></Campo><button className="botao cheio">Guardar artigo</button></form></Folha>}</>
}
