import { ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { avisar, Campo, CampoNumero, Folha } from '../pecas/Ui'
import { hoje, mais } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { avisarFim } from '../lib/avisos'
import { acertos } from '../lib/simulado'
import { gabaritoDe, useProvas } from '../lib/provas'
import { telaAcesa, vibrar } from '../lib/nativo'
import type { Simulado } from '../lib/tipos'

const LETRAS = ['A', 'B', 'C', 'D', 'E']
const relogio = (s: number) => `${s < 0 ? '+' : ''}${Math.floor(Math.abs(s) / 3600) ? `${Math.floor(Math.abs(s) / 3600)}h` : ''}${String(Math.floor(Math.abs(s) / 60) % 60).padStart(2, '0')}:${String(Math.abs(s) % 60).padStart(2, '0')}`
const Linhas = ({ n, valor, nome, aoMudar, certo }: { n: number; valor: string[]; nome: string; aoMudar: (i: number, l: string) => void; certo?: string[] }) => <ol className="folha-resposta">{Array.from({ length: n }, (_, i) => <li key={i}><b>{i + 1}</b><div role="group" aria-label={`${nome} ${i + 1}`}>{LETRAS.map(l => <button type="button" key={l} aria-pressed={valor[i] === l} onClick={() => aoMudar(i, valor[i] === l ? '' : l)}>{l}</button>)}</div>{certo && certo[i] && <small className={certo[i] === valor[i] ? 'ok' : undefined}>{certo[i] === valor[i] ? 'certa' : valor[i] ? `era ${certo[i]}` : `em branco, era ${certo[i]}`}</small>}</li>)}</ol>
const poe = (xs: string[], i: number, l: string) => { while (xs.length <= i) xs.push(''); xs[i] = l }

export function Preparar({ prova, aoFechar, questoes = 16 }: { prova: string; aoFechar: () => void; questoes?: number }) {
  const [n, setN] = useState<number | undefined>(questoes), [min, setM] = useState<number | undefined>(90)
  const comecar = () => { if (!n || n > 120 || !min) return avisar('Diga quantas questões e quantos minutos.'); mudar(x => { x.simuladoAberto = { id: novoId(), prova, data: hoje(), min: Math.round(min), comecou: new Date().toISOString(), marcou: Array(Math.round(n)).fill(''), gabarito: [] } }); aoFechar(); scrollTo(0, 0) }
  return <Folha titulo={`Simulado ${prova}`} aoFechar={aoFechar}><p>O relógio corre mesmo com o app fechado. Marque as respostas aqui e corrija no fim com o gabarito.</p><div className="dois"><Campo nome="Questões"><CampoNumero nome="Questões" valor={n} aoMudar={setN} /></Campo><Campo nome="Minutos"><CampoNumero nome="Minutos" sufixo="min" valor={min} aoMudar={setM} /></Campo></div><p className="nota-p">Confira os dois números na capa da prova.</p><button type="button" className="botao cheio" onClick={comecar}>Começar agora</button></Folha>
}
export function Fazendo({ s, url }: { s: Simulado; url: string }) {
  const [, bate] = useState(0), resta = Math.round(s.min * 60 - (Date.now() - Date.parse(s.comecou)) / 1000), acabou = resta <= 0, respondidas = s.marcou.filter(Boolean).length
  useEffect(() => { telaAcesa(true, 'simulado'); const t = setInterval(() => bate(n => n + 1), 1000); return () => { clearInterval(t); telaAcesa(false, 'simulado') } }, [])
  useEffect(() => { if (acabou) vibrar([300, 120, 300]) }, [acabou])
  // a prova abre em outro app: o aviso do fim precisa tocar mesmo com o Lunário atrás
  useEffect(() => { void avisarFim('simulado', Date.parse(s.comecou) + s.min * 60_000).catch(() => { /* sem permissão */ }) }, [s.comecou, s.min])
  const semAviso = () => void avisarFim('simulado', 0).catch(() => { /* idem */ })
  const terminar = () => { semAviso(); mudar(x => { const y = x.simuladoAberto!; y.fim = new Date().toISOString(); x.simulados.push(y); delete x.simuladoAberto; const min = Math.min(480, Math.round((Date.parse(y.fim) - Date.parse(y.comecou)) / 60000)); if (min > 0) x.tempo.push({ data: y.data, min, area: 'ita' }); const p = (x.provas[y.prova] ??= {}); p.tempo = `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`; p.data = y.data }); scrollTo(0, 0) }
  return <><section className={`simulado-topo${acabou ? ' passou' : ''}`}><div><small>Simulado {s.prova}</small><b role="timer">{relogio(resta)}</b><p>{acabou ? 'O tempo acabou. O que passar conta como extra.' : `${respondidas} de ${s.marcou.length} respondidas`}</p></div><a className="botao-2" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Prova</a></section>
    <Linhas n={s.marcou.length} valor={s.marcou} nome="Questão" aoMudar={(i, l) => mudar(x => { poe(x.simuladoAberto!.marcou, i, l) })} />
    <button type="button" className="botao cheio" onClick={terminar}>Terminar e corrigir</button>
    <button type="button" className="texto-botao" onClick={() => { const antes = s; semAviso(); mudar(x => { delete x.simuladoAberto }); avisar('Simulado descartado.', () => mudar(x => { x.simuladoAberto = antes })) }}>Sair sem guardar</button></>
}
export function Corrigir({ id, aoFechar }: { id: string; aoFechar: () => void }) {
  const s = useEstado().simulados.find(x => x.id === id), prova = useProvas()?.[s?.prova ?? '']; if (!s) return null
  const r = acertos(s), muda = (f: (y: Simulado) => void) => mudar(x => { const y = x.simulados.find(z => z.id === id); if (y) f(y) })
  const guardar = () => {
    mudar(x => { if (r.corrigidas) (x.provas[s.prova] ??= {}).nota = `${r.certas} de ${r.corrigidas}`
      // o gabarito pode ter sido corrigido: o que virou acerto sai do caderno, se ainda não foi mexido
      x.erros = x.erros.filter(y => !y.origem?.startsWith(`sim:${s.id}:`) || y.refeito || y.resolucao || y.foto || r.erradas.includes(+y.origem.split(':')[2]))
      for (const i of r.erradas) { const origem = `sim:${s.id}:${i}`; if (!x.erros.some(y => y.origem === origem)) x.erros.push({ id: novoId(), questao: `Prova ${s.prova}, questão ${i + 1}`, tema: 'Provas anteriores', motivo: 'teoria', resolucao: '', criado: hoje(), volta: mais(hoje(), 7), origem }) } })
    avisar(r.erradas.length ? `${r.certas} de ${r.corrigidas}. As erradas foram para o caderno.` : r.corrigidas ? `${r.certas} de ${r.corrigidas}!` : 'Guardado. Corrija quando quiser.'); aoFechar()
  }
  return <Folha titulo={`Corrigir ${s.prova}`} aoFechar={aoFechar} larga><p>{r.corrigidas ? <><b>{r.certas} de {r.corrigidas}</b> certas até aqui.</> : 'Marque a letra do gabarito em cada questão.'}</p>{prova && prova.matematica.length > 0 && !r.corrigidas && <><button type="button" className="botao cheio" onClick={() => muda(y => { y.gabarito = gabaritoDe(prova, y.marcou.length) })}>Preencher com o gabarito do app</button><p className="nota-p">{prova.oficial ? 'Conferido com o gabarito oficial.' : 'O ITA não publicou o gabarito desta prova: as letras são da resolução do Claude.'} O que ficar em branco você marca pelo PDF.</p></>}<Linhas n={s.marcou.length} valor={s.gabarito} nome="Gabarito da questão" aoMudar={(i, l) => muda(y => { poe(y.gabarito, i, l) })} />
    <ul className="resposta-minha" aria-label="O que marquei">{s.marcou.map((l, i) => s.gabarito[i] ? <li key={i} className={l === s.gabarito[i] ? 'ok' : undefined}>{i + 1}: {l || 'em branco'}</li> : null)}</ul>
    <button type="button" className="botao cheio" onClick={guardar}>Guardar a correção</button><button type="button" className="texto-botao" onClick={() => { mudar(x => { x.simulados = x.simulados.filter(y => y.id !== id) }); aoFechar(); avisar('Simulado apagado.', () => mudar(x => { x.simulados.push(s) })) }}>Apagar</button></Folha>
}
