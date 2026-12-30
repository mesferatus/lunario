import { Campo, Folha } from '../pecas/Ui'
import { DIAS, diaSemana, duracao, hoje, mais, segunda } from '../lib/datas'
import { mudar, useEstado } from '../lib/estado'
import { ir } from '../lib/rota'
import { diaDe, resumoSemana } from '../lib/rotina'
import type { Estado } from '../lib/tipos'

/** quantos blocos marcáveis de cada dia foram feitos */
export function contaSemana(e: Estado, seg: string, h = hoje()) {
  const dias = Array.from({ length: 7 }, (_, i) => mais(seg, i)).filter(d => d <= h).map(d => { const f = e.dias[d]?.feitos ?? [], bs = diaDe(e, d).filter(b => b.marca && !b.opcional); return { d, feitos: bs.filter(b => f.includes(b.id)).length, total: bs.length } })
  return { dias, feitos: dias.reduce((s, x) => s + x.feitos, 0), total: dias.reduce((s, x) => s + x.total, 0), pend: e.pendencias.filter(p => p.feita && segunda(p.feita) === seg).length }
}
export function Fechamento({ seg, aoFechar }: { seg: string; aoFechar: () => void }) {
  const e = useEstado(), r = resumoSemana(e, seg), a = resumoSemana(e, mais(seg, -7)), c = contaSemana(e, seg), f = e.fechos[seg] ?? {}, melhor = [...c.dias].filter(x => x.total).sort((x, y) => y.feitos / y.total - x.feitos / x.total)[0]
  const grava = (k: 'bom' | 'mudar', v: string) => mudar(x => { const y = (x.fechos[seg] ??= {}); if (v.trim()) y[k] = v.trim(); else delete y[k] })
  const compara = (x: number, y: number, fala: (n: number) => string) => x === y || !y ? '' : x > y ? `, ${fala(x - y)} a mais que na outra semana` : `, ${fala(y - x)} a menos que na outra semana`
  return <Folha titulo="Fechar a semana" aoFechar={aoFechar} larga>
    <h3>O que andou</h3><ul className="fecho">
      <li>{r.treinos} {r.treinos === 1 ? 'treino' : 'treinos'}{compara(r.treinos, a.treinos, String)}</li>{r.cardio > 0 && <li>{duracao(r.cardio)} de cardio{compara(r.cardio, a.cardio, duracao)}</li>}<li>{duracao(r.ita)} de ITA{compara(r.ita, a.ita, duracao)}</li><li>{r.topicos} {r.topicos === 1 ? 'aula concluída' : 'aulas concluídas'}</li><li>{c.pend} {c.pend === 1 ? 'pendência resolvida' : 'pendências resolvidas'}</li>
      {c.total > 0 && <li>{c.feitos} de {c.total} blocos da rotina</li>}{melhor && melhor.feitos > 0 && <li>O dia mais cheio de luz foi {DIAS[diaSemana(melhor.d)]}</li>}</ul>
    {c.total > 0 && c.feitos / c.total < .5 && <p className="nota-p">Foi uma semana de lua minguante, e tudo bem. Vale tirar um bloco da próxima em vez de tentar compensar.</p>}
    <Campo nome="Uma coisa boa desta semana"><textarea rows={2} defaultValue={f.bom} onBlur={x => grava('bom', x.target.value)} /></Campo><Campo nome="O que ajustar na próxima"><textarea rows={2} defaultValue={f.mudar} onBlur={x => grava('mudar', x.target.value)} /></Campo>
    <div className="par"><button type="button" className="botao-2" onClick={() => { grava('bom', f.bom ?? ''); aoFechar(); ir('semana') }}>Arrumar a semana</button><button type="button" className="botao-2" onClick={() => { aoFechar(); ir('relatorio') }}>Relatório do mês</button><button type="button" className="botao" onClick={() => { mudar(x => { x.fechos[seg] ??= {} }); aoFechar() }}>Pronto</button></div></Folha>
}
