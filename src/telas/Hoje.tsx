import { seloDe } from '../dados/selos'
import { RodaMagica, Simbolo } from '../pecas/Selo'
import { CircleCheck, CloudMoon, MoonStar, Plus, Sparkles, Timer } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Ar, Festa, Paisagem } from '../pecas/Ceu'
import { Desliza } from '../pecas/Desliza'
import { Abas, avisar, Campo, Folha, Marca, MenuMais, Poucos, Secao, SecaoQueAbre, segurar } from '../pecas/Ui'
import { fala } from '../dados/falas'
import { marcados, rotinaDo } from '../lib/calendario'
import { acoesDe, Detalhe, EditarPendencia, levarPara } from '../pecas/Pendencia'
import { Um } from '../pecas/Diario'
import { Microfone, somar } from '../pecas/Microfone'
import { oQueCabe, tempoLivre } from '../lib/cabe'
import { alternar, largar, levar } from '../lib/pendencias'
import { useEventos } from '../lib/fonteAgenda'
import { feriadosDe } from '../lib/feriados'
import { FaixaCiclo } from '../pecas/FaixaCiclo'
import { Fechamento } from './Fechamento'
import { continuar, topicoDoIta } from '../lib/conteudo'
import { aulasDe } from '../lib/faculdade'
import { FaixaBem } from '../pecas/FaixaBem'
import { cuidadosDe, fazer } from '../lib/cuidados'
import { curta, DIAS, DIAS_CURTOS, diaSemana, duracao, entre, extenso, falaHora, hoje, iso, mais, minutos, relativa, segunda } from '../lib/datas'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { mudar, novoId, useEstado } from '../lib/estado'
import { desenhoLuz, fase, proxima } from '../lib/lua'
import { paraHoje } from '../lib/revisao'
import { CURTOS, diaDe, resumoSemana, tipoDoDia } from '../lib/rotina'
import { linha } from '../lib/texto'
import { useAgora, contaDoDia, useHumor } from '../lib/humor'
import { guardarPendencia, Lido, type Criacao } from '../pecas/Criar'
import { saudacao } from '../pecas/Casca'
import { ir } from '../lib/rota'
import { tocar } from '../lib/som'
import { useTema } from '../lib/tema'
import type { Bloco, Estado } from '../lib/tipos'

export { useAgora }
export function LuaReal({ data, tamanho = 34 }: { data: Date; tamanho?: number }) {
  const f = fase(data)
  return <svg viewBox="0 0 40 40" width={tamanho} height={tamanho} aria-hidden="true"><circle cx="20" cy="20" r="17" className="lua-escura" /><path d={desenhoLuz(f.giro, 20, 20, 17)} className="lua-clara" transform="rotate(180 20 20)" /></svg>
}
/** para onde o bloco leva */
export function destino(e: Estado, b: Pick<Bloco, 'tipo' | 'id' | 'dia'>, data: string): string | null {
  if (b.tipo === 'ita') { if (b.dia === 6 && b.id.endsWith(':ita')) return 'ita/provas'; if (b.dia === 0 && b.id.endsWith(':ita')) return 'ita/erros'; const o = topicoDoIta(e, data); return o ? `topico/${o.t.id}` : 'ita' }
  if (b.tipo === 'estudos') { const o = continuar(e); return o ? `topico/${o.t.id}` : 'estudos' }
  return ({ treino: 'treino', leve: 'treino/cardio', aula: 'faculdade', facul: 'faculdade', espirito: 'espirito', casa: 'cuidados/casa' } as Record<string, string>)[b.tipo] ?? (b.id.endsWith(':planejar') ? 'semana' : null)
}

interface Atrasado { id: string; texto: string; data: string; pend?: string; bloco?: Bloco; erro?: string }
export function atrasados(e: Estado, h: string): Atrasado[] {
  const pend: Atrasado[] = e.pendencias.filter(p => !p.feita && !p.largada && p.data && p.data < h).map(p => ({ id: p.id, texto: p.texto, data: p.data!, pend: p.id })).sort((a, b) => b.data.localeCompare(a.data)), xs: Atrasado[] = []
  for (let i = 1; i <= 3; i++) {
    const d = mais(h, -i), x = e.dias[d]; if (!e.boasVindas || d < e.boasVindas || x?.corrido) continue
    for (const b of diaDe(e, d)) if (['ita', 'estudos', 'treino'].includes(b.tipo) && b.marca && !x?.feitos.includes(b.id) && !x?.largados?.includes(b.id)) xs.push({ id: `${d}:${b.id}`, texto: b.nome, data: d, bloco: b })
  }
  // os blocos perdidos ficam em 3, para não assustar; pendência com data nunca some da lista
  return [...pend, ...xs.sort((a, b) => b.data.localeCompare(a.data)).slice(0, 3)]
}

function OutroDia({ d, abrir }: { d: string; abrir: (id: string) => void }) {
  const e = useEstado(), xs = [...rotinaDo(e, d).filter(x => x.bloco!.marca), ...marcados(e, d, d, useEventos())].sort((a, b) => (a.hora ?? '').localeCompare(b.hora ?? ''))
  return xs.length ? <ul className="linha-tempo">{xs.map(x => <li key={x.id} className={x.feito ? 'feito' : undefined}><time>{x.hora && falaHora(x.hora)}</time><i className={`ponto-k k-${x.tipo}`} aria-hidden="true" />{x.pend ? <button type="button" className="item-texto" onClick={() => abrir(x.pend!.id)}>{x.nome}{x.sub && <small>{x.sub}</small>}</button> : <span className="item-texto">{x.nome}{x.sub && <small>{x.sub}</small>}</span>}</li>)}</ul> : <p className="nota-p">Nada marcado para este dia.</p>
}

/** Sobrou um tempo: até três coisas que cabem nele. */
function CabeAgora({ livre, criar, abrir }: { livre: number; criar: (c: Criacao) => void; abrir: (id: string) => void }) {
  const e = useEstado(), [quer, setQ] = useState(0), min = quer || Math.min(60, livre), xs = oQueCabe(e, hoje(), min)
  if (livre < 5) return null
  return <SecaoQueAbre titulo="Cabe agora" guarda="cabe" resumo={livre >= 60 ? 'Ideias para o seu tempo livre' : `Ideias para ${livre} min livres`}><div className="chips" role="group" aria-label="Quanto tempo tenho">{[5, 15, 30, 60].filter(n => n <= Math.max(5, livre)).map(n => <button type="button" key={n} aria-pressed={n === quer} onClick={() => setQ(n === quer ? 0 : n)}>{n} min</button>)}</div>
    <ul className="itens cabe">{xs.map(x => <li key={x.id}><button type="button" className="item-texto" onClick={() => { if (x.criar) criar({ o: x.criar }); else if (x.pend) abrir(x.pend); else ir(x.ir!) }}>{x.nome}<small>{x.porque}, cerca de {x.min} min</small></button></li>)}</ul></SecaoQueAbre>
}

export function Hoje({ criar }: { criar: (c: Criacao) => void }) {
  const e = useEstado(), agora = useAgora(), h = hoje(), t = useTema(), dia = e.dias[h], feitos = dia?.feitos ?? [], blocos = useMemo(() => diaDe(e, h), [e, h]), min = agora.getHours() * 60 + agora.getMinutes()
  const { falando } = useHumor()
  // o app costuma dormir aberto: virou o dia, a agenda volta para hoje
  useEffect(() => { setSel(h) }, [h])
  const [entrada, setEntrada] = useState(''), [sel, setSel] = useState(h), [editar, setEd] = useState<string | null>(null), [fecho, setFecho] = useState(false), [mover, setMover] = useState<Atrasado | null>(null), [inteiro, setInteiro] = useState(false)
  const pend = e.pendencias.filter(p => !p.largada && (p.feita ? p.feita === h : !p.data || p.data === h)).sort((a, b) => (a.hora ?? (a.data ? '98' : '99')).localeCompare(b.hora ?? (b.data ? '98' : '99')))
  const doDia = pend.filter(p => p.data === h || p.feita === h), soltas = pend.filter(p => !p.data && !p.feita)
  const prazos = e.materias.flatMap(m => m.prazos.filter(p => p.data >= h && entre(h, p.data) <= 7 && !p.feito).map(p => ({ ...p, m }))), cuidados = cuidadosDe(e, h), erros = e.erros.filter(x => !x.refeito && x.volta && x.volta <= h).slice(0, 5)
  const corrido = !!dia?.corrido
  const { total, prontos } = contaDoDia(e, h), cheia = total ? prontos / total : 0
  const agoraB = blocos.find(b => minutos(b.ini) <= min && min < minutos(b.fim)), prox = blocos.find(b => minutos(b.ini) > min && b.tipo !== 'pausa' && !feitos.includes(b.id)), destaque = agoraB && agoraB.marca && !feitos.includes(agoraB.id) ? agoraB : prox
  const marcarBloco = (id: string) => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }), i = d.feitos.indexOf(id); if (i < 0) d.feitos.push(id); else d.feitos.splice(i, 1) })
  const concluirPend = (id: string) => mudar(x => { alternar(x, id, h, novoId) })
  const anotar = () => { if (!entrada.trim()) return; guardarPendencia(entrada); setEntrada('') }
  const resumo = resumoSemana(e, h), fila = paraHoje(e, h), atras = atrasados(e, h), real = fase(agora), cheiaEm = proxima(agora, .5)
  const tiraAtrasado = (a: Atrasado, data?: string) => mudar(x => {
    if (a.pend) { const p = x.pendencias.find(y => y.id === a.pend)!; if (data) levar(p, data); else largar(p, h); return }
    const d = (x.dias[a.data] ??= { feitos: [] }); (d.largados ??= []).push(a.bloco!.id)
    if (data) x.pendencias.push({ id: novoId(), texto: a.texto, data, de: a.bloco!.tipo })
  })
  const cheiaAntes = useRef(cheia), [festa, setFesta] = useState(false)
  useEffect(() => { const antes = cheiaAntes.current; cheiaAntes.current = cheia; if (cheia !== 1 || antes === 1) return; tocar('festa'); setFesta(true); const f = setTimeout(() => setFesta(false), 3200); return () => { clearTimeout(f); setFesta(false) } }, [cheia])
  const adiar = (id: string) => levarPara(e.pendencias.find(p => p.id === id)!, mais(h, 1))
  const eventos = useEventos().filter(x => x.data === h), feriado = feriadosDe(e, +h.slice(0, 4)).find(f => f.data === h), comHora = e.cuidados.filter(c => c.marcado?.data === h), fase4 = [0, 2, 4, 6].indexOf(Math.round(real.giro * 8) % 8), rituais = e.rituais.filter(r => r.fase !== undefined && r.fase === fase4 && (!r.feito || r.feito === h || entre(r.feito, h) > 14))
  const aulas = e.config.ferias || feriado ? [] : e.materias.flatMap(m => aulasDe(m).filter(a => a.dia === diaSemana(h)).map(a => ({ ...a, m })))
  const linhas = [...blocos.filter(b => inteiro || b.marca).map(b => ({ hora: b.ini, b, p: undefined, v: undefined })), ...doDia.filter(p => p.hora).map(p => ({ hora: p.hora!, p, b: undefined, v: undefined })), ...[...eventos.filter(x => x.ini).map(x => ({ hora: x.ini!, nome: x.nome, sub: x.onde })), ...comHora.filter(c => c.marcado!.hora).map(c => ({ hora: c.marcado!.hora!, nome: c.nome, sub: c.marcado!.onde ?? 'horário marcado' }))].map(v => ({ hora: v.hora, v, b: undefined, p: undefined }))].sort((a, b) => a.hora.localeCompare(b.hora))
  const linhaPend = (p: (typeof pend)[number]) => <Desliza key={p.id} {...segurar(p.texto, () => acoesDe(p, () => setEd(p.id)))} className={p.feita ? 'feito' : undefined} aoFazer={() => { tocar(p.feita ? 'desfeito' : 'feito'); concluirPend(p.id) }} aoAdiar={p.feita ? undefined : () => adiar(p.id)}><Marca nome={p.texto} feito={!!p.feita} aoMudar={() => concluirPend(p.id)} /><button type="button" className="item-texto" onClick={() => setEd(p.id)}>{p.texto}<Detalhe p={p} /></button></Desliza>

  const tambem = aulas.length + cuidados.length + prazos.length + erros.length + rituais.length, { parteHoje = 'tarefas' } = useDaqui(), parte = parteHoje === 'mais' && !tambem ? 'tarefas' : parteHoje
  const seg = segunda(h), semana = Array.from({ length: 7 }, (_, i) => mais(seg, i)), ehHoje = sel === h, daSemana = marcados(e, semana[0], semana[6], useEventos()).filter(x => !x.feito)
  return <>{festa && <Festa />}
    <header className="cabeca-pc"><h1>{saudacao(e.config.nome)}</h1><p>{DIAS[diaSemana(h)]}, {extenso(h)}</p><p><q>{fala(falando, agora.getDate())}</q></p></header>
    <div className="painel"><div className="painel-a">
      <section className="cartaz agenda-dia">
        <div className="tira sem-deslize" role="group" aria-label="Dias da semana">{semana.map(d => <button type="button" key={d} aria-pressed={d === sel} aria-label={`${DIAS[diaSemana(d)]}, ${extenso(d)}`} className={d === h ? 'e-hoje' : undefined} onClick={() => setSel(d)}><small>{DIAS_CURTOS[diaSemana(d)]}</small><b>{+d.slice(8)}</b><span className="pontos" aria-hidden="true">{daSemana.filter(x => x.data === d).slice(0, 3).map(x => <i key={x.id} className={`k-${x.tipo}`} />)}</span></button>)}</div>
        <div className="dia-cab"><div className="dia-topo"><h2>{ehHoje ? 'Hoje' : DIAS[diaSemana(sel)]}</h2><span>{ehHoje ? corrido ? 'Só o essencial' : tipoDoDia(e, h) : tipoDoDia(e, sel)}{ehHoje && feriado?.facultativo && `, ${feriado.nome}`}</span>{ehHoje && total > 0 && <b>{prontos} de {total}</b>}</div>
        <div className="dia-acoes"><button type="button" className="botao-2" onClick={() => criar({ o: 'dia' })}><MoonStar size={17} />Meu dia</button>{ehHoje && h >= e.config.inicio ? <button type="button" className="botao-2" aria-pressed={corrido} onClick={() => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }); d.corrido = !d.corrido })}><CloudMoon size={17} />Dia corrido</button> : !ehHoje && <button type="button" className="botao-2" onClick={() => setSel(h)}>Voltar para hoje</button>}<MenuMais nome="Mais do dia"><button type="button" onClick={() => setInteiro(v => !v)}>{inteiro ? 'Mostrar só o que é para marcar' : 'Ver o dia inteiro, com trabalho'}</button><button type="button" onClick={() => ir('semana/semana')}>Abrir a semana</button><button type="button" onClick={() => setFecho(true)}>Fechar a semana</button></MenuMais></div></div>
        {!ehHoje ? <OutroDia d={sel} abrir={setEd} /> : <>
          {destaque && <div className="agora-faixa"><div><small>{destaque === agoraB ? 'Agora' : `A seguir, ${falaHora(destaque.ini)}`}</small><b>{destaque.nome}</b>{destaque.tipo === 'ita' && topicoDoIta(e, h) && diaSemana(h) > 0 && diaSemana(h) < 6 && <small>{topicoDoIta(e, h)!.t.nome}</small>}</div>{destino(e, destaque, h) && <button type="button" className="botao" onClick={() => ir(destino(e, destaque, h)!)}>Abrir</button>}</div>}
    {(eventos.some(x => !x.ini) || comHora.some(c => !c.marcado!.hora)) && <ul className="dia-todo" aria-label="O dia todo">{[...eventos.filter(x => !x.ini).map(x => x.nome), ...comHora.filter(c => !c.marcado!.hora).map(c => c.nome)].map((x, i) => <li key={i}>{x}</li>)}</ul>}
      {linhas.length > 0 && <Poucos nome="o dia" classe="linha-tempo" n={Math.max(6, linhas.findIndex(l => minutos(l.hora) >= min) + 3)} itens={linhas.map(({ b, p, v }) => v ? <li key={`${v.hora}${v.nome}`} className="evento"><time>{falaHora(v.hora)}</time><i className="ponto-k k-agenda" aria-hidden="true" /><span className="item-texto">{v.nome}<small>{v.sub ?? 'da sua agenda'}</small></span></li>
        : p ? <li key={p.id} className={p.feita ? 'feito' : undefined} {...segurar(p.texto, () => acoesDe(p, () => setEd(p.id)))}><time>{falaHora(p.hora!)}</time><Marca nome={p.texto} feito={!!p.feita} aoMudar={() => concluirPend(p.id)} /><button type="button" className="item-texto" onClick={() => setEd(p.id)}>{p.texto}<Detalhe p={p} /></button></li>
        : <li key={b!.id} className={`${feitos.includes(b!.id) ? 'feito' : ''}${b!.marca ? '' : ' fundo'}${b === agoraB ? ' agora' : ''}`}><time>{falaHora(b!.ini)}</time>{b!.marca ? <Marca nome={b!.nome} feito={feitos.includes(b!.id)} aoMudar={() => marcarBloco(b!.id)} /> : <i className="ponto-k" aria-hidden="true" />}
          {destino(e, b!, h) ? <button type="button" className="item-texto" onClick={() => ir(destino(e, b!, h)!)}>{b!.nome}{(b!.opcional || b!.solto) && <small>{b!.opcional ? 'se quiser' : `até ${falaHora(b!.fim)}`}</small>}</button> : <span className="item-texto">{b!.nome}<small>até {falaHora(b!.fim)}</small></span>}</li>)} />}
      {corrido && <ul className="itens curto">{CURTOS.map(c => <li key={c.id} className={feitos.includes(c.id) ? 'feito' : undefined}><Marca nome={c.nome} feito={feitos.includes(c.id)} aoMudar={() => marcarBloco(c.id)} /><button type="button" className="item-texto" onClick={() => ir(c.tipo === 'treino' ? 'treino/curto' : destino(e, { tipo: 'ita', id: '1:x', dia: 1 }, h)!)}>{c.nome}</button></li>)}<li className="nota-p">Um dos dois basta.</li></ul>}
      {doDia.filter(p => !p.hora).length > 0 && <ul className="itens">{doDia.filter(p => !p.hora).map(linhaPend)}</ul>}
          {!linhas.length && !doDia.length && <p className="nota-p">{h < e.config.inicio ? `Dia livre. A rotina começa em ${extenso(e.config.inicio)}.` : 'Dia livre por aqui.'}</p>}
          {h < e.config.inicio && <button type="button" className="botao-2" onClick={() => mudar(x => { x.config.inicio = h })}>Começar a rotina hoje</button>}</>}
      </section></div>
<div className="painel-b">
      <section className="cartaz ceu-cartaz"><Paisagem cena={t.cena} escuro={t.escuro} />{e.config.ar === 'ceu' && <Ar tipo={t.ar} />}<RodaMagica id={t.id} classe="do-ceu" />
        <div className="ceu-num"><small>{total ? 'Feito hoje' : 'Lua de hoje'}</small><b>{total ? `${Math.round(cheia * 100)}%` : real.nome}</b><p>{total ? `${real.nome}, ` : ''}cheia em {curta(iso(cheiaEm))}</p></div><LuaReal data={agora} tamanho={84} /><p className="sentido"><Simbolo id={t.id} t={22} />{seloDe(t.id)?.sentido}</p>
        <dl><div><dt>ITA na semana</dt><dd>{duracao(resumo.ita)}</dd></div><div><dt>Treinos</dt><dd>{resumo.treinos}</dd></div><div><dt>Aulas</dt><dd>{resumo.topicos}</dd></div></dl></section>
      <div className="atalhos"><button type="button" onClick={() => criar({ o: 'pendencia' })}><i><CircleCheck size={19} /></i>Pendência</button><button type="button" onClick={() => criar({ o: 'foco' })}><i><Timer size={19} /></i>Foco</button><button type="button" onClick={() => criar({ o: 'revisar' })}><i><Sparkles size={19} /></i>Cartões{fila.length > 0 && <em aria-label={`${fila.length} para hoje`}>{fila.length}</em>}</button></div>
    </div></div>
    <div className="hoje-partes"><Abas nome="Partes do Início" atual={parte} aoMudar={k => mudarDaqui({ parteHoje: k })} itens={[['tarefas', soltas.length + atras.length ? `Tarefas, ${soltas.length + atras.length}` : 'Tarefas'], ['mim', 'Como estou'], ...(tambem ? [['mais', `Também hoje, ${tambem}`] as [string, string]] : [])]} /></div>
    <div className="grade" data-parte={parte}>
      <div className="parte-hoje" data-e="tarefas">
      <Secao titulo="Pendências" acao={<span className="nota-p">{soltas.length > 0 && `${soltas.length} sem data`}</span>}>
        <form className="rapida" onSubmit={x => { x.preventDefault(); anotar() }}><input value={entrada} onChange={x => setEntrada(x.target.value)} aria-label="Nova pendência" placeholder="Ligar para a clínica sexta 14h" enterKeyHint="done" /><Microfone dica="Ligar para a clínica sexta às 14 horas" aoTexto={x => setEntrada(y => somar(y, x))} /><button className="botao" aria-label="Adicionar"><Plus size={22} /></button></form>
        <Lido texto={entrada} />{soltas.length > 0 ? <Poucos nome="pendências" classe="itens" n={4} itens={[...soltas].reverse().map(linhaPend)} /> : <p className="nota-p">Nada solto por aqui.</p>}
      </Secao>
      {ehHoje && !corrido && <CabeAgora livre={tempoLivre(e, h, min)} criar={criar} abrir={setEd} />}
    {atras.length > 0 && <Secao titulo="Ficou para trás"><Poucos nome="o que ficou para trás" classe="itens" n={2} itens={atras.map(a => <li key={a.id} className="atras"><p>{a.texto}<small>{relativa(a.data)}</small></p><div className="linha-botoes"><button type="button" className="botao-2" onClick={() => tiraAtrasado(a, h)}>Fazer hoje</button><button type="button" className="botao-2" onClick={() => setMover(a)}>Reagendar</button><button type="button" className="texto-botao" onClick={() => { const antes = a.pend && e.pendencias.find(p => p.id === a.pend), dia = e.dias[a.data]; tiraAtrasado(a); avisar(antes && antes.repete ? 'Pulei esta vez. A próxima continua marcada.' : 'Saiu da lista.', () => mudar(x => { if (antes) { const i = x.pendencias.findIndex(p => p.id === antes.id); if (i >= 0) x.pendencias[i] = antes } else if (dia) x.dias[a.data] = dia; else delete x.dias[a.data] })) }}>{a.pend && e.pendencias.find(p => p.id === a.pend)?.repete ? 'Pular esta' : 'Deixar pra lá'}</button></div></li>)} /></Secao>}
      </div><div className="parte-hoje" data-e="mim"><Secao titulo="Como você está?"><Um qual="sono" titulo="Como dormi" /><Um qual="humor" titulo="Como estou" /></Secao><FaixaCiclo /><FaixaBem />
      </div><div className="parte-hoje" data-e="mais">
    {tambem > 0 && <Secao titulo="Também hoje"><ul className="itens">
      {aulas.map((a, i) => <li key={`${a.m.id}${i}`}><button type="button" className="item-texto" onClick={() => ir('faculdade')}>Aula de {a.m.nome}<small>{[a.hora && falaHora(a.hora), a.local && !/^https?:/.test(a.local) && a.local].filter(Boolean).join(', ')}</small></button></li>)}
      {rituais.map(r => <li key={r.id} className={r.feito === h ? 'feito' : undefined}><Marca nome={r.nome} feito={r.feito === h} aoMudar={() => mudar(x => { const y = x.rituais.find(z => z.id === r.id)!; if (y.feito === h) delete y.feito; else y.feito = h })} /><button type="button" className="item-texto" onClick={() => ir('espirito/lua')}>{r.nome}<small>{real.nome}</small></button></li>)}
      {prazos.map(p => <li key={p.id}><Marca nome={p.nome} feito={false} aoMudar={() => mudar(x => { for (const m of x.materias) for (const y of m.prazos) if (y.id === p.id) y.feito = h })} /><button type="button" className="item-texto" onClick={() => ir('faculdade')}>{p.nome}<small>{p.m.nome}, {relativa(p.data)}</small></button></li>)}
      {erros.map(x => <li key={x.id}><Marca nome={`Refazer: ${x.questao}`} feito={false} aoMudar={() => mudar(y => { y.erros.find(z => z.id === x.id)!.refeito = h })} /><button type="button" className="item-texto" onClick={() => ir('ita/erros')}>Refazer: {linha(x.questao)}<small>{x.tema}</small></button></li>)}
      {cuidados.map(c => <li key={c.id}><Marca nome={c.nome} feito={false} aoMudar={() => { mudar(x => { fazer(x.cuidados.find(z => z.id === c.id)!, h) }); avisar('Feito! Já marquei a próxima vez.', () => mudar(x => { x.cuidados[x.cuidados.findIndex(z => z.id === c.id)] = c })) }} /><button type="button" className="item-texto" onClick={() => ir(c.grupo === 'casa' ? 'cuidados/casa' : 'cuidados')}>{c.nome}</button></li>)}
    </ul></Secao>}</div>

    {diaSemana(h) === 0 && h >= e.config.inicio && <section className="revisao-chamada"><CloudMoon size={24} /><div><h2>Fechar a semana</h2><p>O que andou e o que ajustar, em 2 minutos.</p></div><button type="button" className="botao" onClick={() => setFecho(true)}>{e.fechos[seg] ? 'Rever' : 'Fechar'}</button></section>}
    </div>

    {mover && <Folha titulo="Reagendar" aoFechar={() => setMover(null)}><p>{mover.texto}</p><div className="linha-botoes">{[1, 2, 3, 7].map(d => <button type="button" key={d} className="botao-2" onClick={() => { tiraAtrasado(mover, mais(h, d)); setMover(null) }}>{relativa(mais(h, d))}</button>)}</div><Campo nome="Outro dia"><input type="date" min={h} onChange={x => { if (x.target.value >= h) { tiraAtrasado(mover, x.target.value); setMover(null) } }} /></Campo></Folha>}
    {editar && <EditarPendencia key={editar} id={editar} aoFechar={() => setEd(null)} />}
    {fecho && <Fechamento seg={seg} aoFechar={() => setFecho(false)} />}
  </>
}
