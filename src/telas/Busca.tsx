import { useEffect, useMemo, useRef, useState } from 'react'
import { APOSTILAS } from '../lib/provas'
import { avisar, Folha } from '../pecas/Ui'
import { NOMES, notasDe, PARTES, TOPICOS } from '../lib/conteudo'
import { falaHora, relativa } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { entender } from '../lib/frase'
import { falaRepete } from '../lib/pendencias'
import { ir } from '../lib/rota'
import { TELAS } from '../pecas/Casca'
import type { Criacao } from '../pecas/Criar'
import { SECOES } from '../dados/secoes'

const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const LUGARES: [string, string][] = [...Object.entries(TELAS).map(([k, t]) => [k, t.n] as [string, string]), ['ita', 'ITA'], ['ita/apostilas', 'Apostilas do ITA'], ['ita/mapa', 'Mapa da prova do ITA'], ['ita/ingles', 'Inglês em cartões'], ['caderno', 'Meus grifos'], ['caderno/duvidas', 'Dúvidas para o professor'], ['caderno/cartoes', 'Meus cartões'], ['ita/leituras', 'Leituras do setor aeroespacial'], ['ita/provas', 'Provas antigas'], ['ita/erros', 'Caderno de erros'], ['ita/formulas', 'Folha de fórmulas'], ['ita/tese', 'Minha tese'], ['treino/cardio', 'Cardio'], ['treino/alongar', 'Alongamentos guiados'], ['treino/cargas', 'Cargas e recordes'], ['treino/corpo', 'Corpo, peso e medidas'], ['cuidados/bem', 'Água, remédios e refeições'], ['cuidados/casa', 'Cuidados com a casa'], ['cuidados/graficos', 'Gráficos de sono, humor e treino'], ['relatorio', 'Relatório do mês em PDF'], ['faculdade', 'Faculdade'], ['semana/semana', 'Semana'], ['semana/lista', 'Lista de datas'], ...SECOES.map(x => [`ajustes/${x.id}`, `Ajustes: ${x.nome}`] as [string, string])]
interface Linha { nome: string; lado: string; faz: () => void; peso: number }
/** Buscar e mandar: acha telas, aulas, pendências e também cria. Setas e Enter funcionam. */
export function Busca({ aoFechar, criar }: { aoFechar: () => void; criar: (c: Criacao) => void }) {
  const e = useEstado(), [q, setQ] = useState(''), [sel, setSel] = useState(0), lista = useRef<HTMLUListElement>(null), [notas, setN] = useState<Record<string, string>>({})
  useEffect(() => { void Promise.all(PARTES.map(p => notasDe(p.id))).then(xs => setN(Object.fromEntries(xs.flatMap(x => Object.entries(x).map(([k, v]) => [k, limpo(v)]))))) }, [])
  const lido = entender(q), guardar = () => { mudar(x => { x.pendencias.push({ id: novoId(), ...lido }) }); avisar(lido.data ? `Guardei para ${relativa(lido.data)}.` : 'Guardei nas pendências.') }
  const rs = useMemo(() => {
    const b = limpo(q.trim()), r: Linha[] = [], cria = (o: Criacao['o'], nome: string, lado = 'ação') => r.push({ nome, lado, faz: () => criar({ o }), peso: 0 }), tem = (n: string) => !b || limpo(n).includes(b)
    if (tem('Nova pendência')) cria('pendencia', 'Nova pendência', 'N')
    if (tem('Novo prazo da faculdade')) cria('prazo', 'Novo prazo da faculdade')
    if (tem('Nova data importante')) cria('data', 'Nova data importante')
    if (tem('Começar um foco')) cria('foco', 'Começar um foco')
    if (tem('Revisar cartões')) cria('revisar', 'Revisar cartões')
    if (tem('Anotar meu dia, sono e humor')) cria('dia', 'Anotar meu dia, sono e humor')
    for (const [k, n] of b ? LUGARES : LUGARES.slice(0, 10)) if (tem(n)) r.push({ nome: `Ir para ${n}`, lado: 'tela', faz: () => ir(k), peso: 0 })
    if (b.length < 2) return r
    for (const o of TOPICOS.values()) { const n = limpo(`${o.t.nome} ${o.t.cod} ${o.m.nome}`).includes(b); if (n || notas[o.t.id]?.includes(b) || limpo(e.notas[o.t.id]?.html ?? '').includes(b)) r.push({ nome: o.t.nome, lado: `${NOMES[o.p.id]}${n ? '' : ', na anotação'}`, faz: () => ir(`topico/${o.t.id}`), peso: n ? 1 : 3 }) }
    for (const a of APOSTILAS) if (limpo(`${a.nome} ${a.resumo} ${a.capitulos.map(c => c.nome).join(' ')}`).includes(b)) r.push({ nome: a.nome, lado: 'apostila', faz: () => ir(`apostila/${a.id}`), peso: limpo(a.nome).includes(b) ? 1 : 2 })
    for (const p of e.pendencias) if (!p.largada && limpo(p.texto).includes(b)) r.push({ nome: p.texto, lado: p.feita ? 'pendência feita' : 'pendência', faz: () => ir('hoje'), peso: 2 })
    for (const x of e.erros) if (limpo(x.questao + x.resolucao).includes(b)) r.push({ nome: x.questao, lado: 'caderno de erros', faz: () => ir('ita/erros'), peso: 2 })
    return r.sort((a, c) => a.peso - c.peso).slice(0, 40)
  }, [q, notas, e, criar])
  const linhas: Linha[] = q.trim().length > 1 ? [...rs, { nome: `Guardar “${lido.texto}” como pendência`, lado: lido.data ? `${relativa(lido.data)}${lido.hora ? `, ${falaHora(lido.hora)}` : ''}${lido.repete ? `, ${falaRepete(lido.repete)}` : ''}` : 'criar', faz: guardar, peso: 9 }] : rs, i = Math.min(sel, linhas.length - 1), usa = (l?: Linha) => { if (!l) return; aoFechar(); l.faz() }
  useEffect(() => { lista.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }) }, [i])
  return <Folha titulo="Buscar em tudo" classe="folha-paleta" aoFechar={aoFechar} topo={<input type="text" inputMode="search" enterKeyHint="go" autoFocus role="combobox" aria-expanded="true" aria-controls="achados" aria-activedescendant={`achado-${i}`} aria-label="Buscar em tudo" placeholder="Buscar aula, pendência, tela…" value={q} onChange={x => { setQ(x.target.value); setSel(0) }} onKeyDown={x => { if (x.key === 'ArrowDown' || x.key === 'ArrowUp') { x.preventDefault(); setSel((i + (x.key === 'ArrowDown' ? 1 : -1) + linhas.length) % linhas.length) } else if (x.key === 'Enter') { x.preventDefault(); usa(linhas[i]) } }} />}>
    <ul className="achados" id="achados" role="listbox" aria-label="Resultados" ref={lista}>{linhas.map((l, n) => <li key={n} id={`achado-${n}`} role="option" aria-selected={n === i} onMouseMove={() => { if (n !== i) setSel(n) }} onClick={() => usa(l)}><span>{l.nome}</span><small>{l.lado}</small></li>)}</ul></Folha>
}
