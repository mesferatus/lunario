import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { avisar, Folha } from '../pecas/Ui'
import { NOMES, notasDe, PARTES, TOPICOS } from '../lib/conteudo'
import { falaHora, relativa } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { entender } from '../lib/frase'
import { falaRepete } from '../lib/pendencias'
import { ir } from '../lib/rota'

const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const TELAS: [string, string][] = [['hoje', 'Hoje'], ['semana', 'Semana'], ['ita', 'ITA'], ['ita/provas', 'Provas antigas'], ['ita/erros', 'Caderno de erros'], ['ita/formulas', 'Folha de fórmulas'], ['ita/tese', 'Minha tese'], ['estudos', 'Estudos'], ['treino', 'Treino'], ['treino/corpo', 'Corpo, peso e medidas'], ['faculdade', 'Faculdade'], ['cuidados', 'Cuidados, sono e humor'], ['ciclo', 'Ciclo menstrual'], ['espirito', 'Espiritualidade, tarô e Kali'], ['metas', 'Metas e datas'], ['ceu', 'Meu céu'], ['ajustes', 'Ajustes, temas e backup']]
export function Busca({ aoFechar }: { aoFechar: () => void }) {
  const e = useEstado(), [q, setQ] = useState(''), [notas, setN] = useState<Record<string, string>>({})
  useEffect(() => { void Promise.all(PARTES.map(p => notasDe(p.id))).then(xs => setN(Object.fromEntries(xs.flatMap(x => Object.entries(x).map(([k, v]) => [k, limpo(v)]))))) }, [])
  const rs = useMemo(() => {
    const b = limpo(q.trim()); if (b.length < 2) return []
    const r: { para: string; nome: string; sub: string; peso: number }[] = TELAS.filter(t => limpo(t[1]).includes(b)).map(t => ({ para: t[0], nome: t[1], sub: 'Tela', peso: 0 }))
    for (const o of TOPICOS.values()) { const n = limpo(`${o.t.nome} ${o.t.cod} ${o.m.nome}`).includes(b); if (n || notas[o.t.id]?.includes(b) || limpo(e.notas[o.t.id]?.html ?? '').includes(b)) r.push({ para: `topico/${o.t.id}`, nome: o.t.nome, sub: `${NOMES[o.p.id]}${n ? '' : ', na anotação'}`, peso: n ? 1 : 3 }) }
    for (const p of e.pendencias) if (!p.largada && limpo(p.texto).includes(b)) r.push({ para: 'hoje', nome: p.texto, sub: p.feita ? 'Pendência feita' : 'Pendência', peso: 2 })
    for (const x of e.erros) if (limpo(x.questao + x.resolucao).includes(b)) r.push({ para: 'ita/erros', nome: x.questao, sub: 'Caderno de erros', peso: 2 })
    return r.sort((a, c) => a.peso - c.peso).slice(0, 40)
  }, [q, notas, e])
  const lido = entender(q), guardar = () => { mudar(x => { x.pendencias.push({ id: novoId(), ...lido }) }); avisar(lido.data ? `Guardei para ${relativa(lido.data)}.` : 'Guardei nas pendências.'); aoFechar() }
  return <Folha titulo="Buscar ou anotar" aoFechar={aoFechar} larga><input type="search" className="busca" autoFocus aria-label="Buscar em tudo" placeholder="Aula, fórmula, pendência…" value={q} onChange={x => setQ(x.target.value)} /><ul className="achados">{rs.map((r, i) => <li key={i}><button type="button" className="item-texto" onClick={() => { aoFechar(); ir(r.para) }}>{r.nome}<small>{r.sub}</small></button></li>)}</ul>{q.trim().length > 1 && <button type="button" className="botao-2 cheio" onClick={guardar}><Plus size={19} />Guardar como pendência{lido.data ? `, ${relativa(lido.data)}${lido.hora ? ` às ${falaHora(lido.hora)}` : ''}${lido.repete ? `, ${falaRepete(lido.repete)}` : ''}` : ''}</button>}</Folha>
}
