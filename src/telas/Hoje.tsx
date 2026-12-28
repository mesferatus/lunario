import { CloudMoon, Plus, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Luma, type Humor } from '../pecas/Luma'
import { Ar, Festa, Paisagem } from '../pecas/Ceu'
import { Desliza } from '../pecas/Desliza'
import { Revisao } from '../pecas/Cartoes'
import { useFoco } from '../pecas/Foco'
import { avisar, Campo, Folha, Marca, Secao } from '../pecas/Ui'
import { fala, FALAS } from '../dados/falas'
import { continuar, topicoDoIta } from '../lib/conteudo'
import { cuidadosDe } from '../lib/cuidados'
import { curta, DIAS, diaSemana, duracao, entre, extenso, falaHora, hoje, mais, minutos, relativa } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { entender } from '../lib/frase'
import { desenhoLuz, fase, proxima } from '../lib/lua'
import { paraHoje } from '../lib/revisao'
import { CURTOS, diaDe, resumoSemana, tipoDoDia } from '../lib/rotina'
import { linha } from '../lib/texto'
import { ir } from '../lib/rota'
import { tocar } from '../lib/som'
import { useTema } from '../lib/tema'
import type { Bloco, Estado } from '../lib/tipos'

export function useAgora() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => { const f = () => setD(new Date()), t = setInterval(f, 30_000); addEventListener('visibilitychange', f); return () => { clearInterval(t); removeEventListener('visibilitychange', f) } }, [])
  return d
}
export function LuaReal({ data, tamanho = 34 }: { data: Date; tamanho?: number }) {
  const f = fase(data)
  return <svg viewBox="0 0 40 40" width={tamanho} height={tamanho} aria-hidden="true"><circle cx="20" cy="20" r="17" className="lua-escura" /><path d={desenhoLuz(f.giro, 20, 20, 17)} className="lua-clara" transform="rotate(180 20 20)" /></svg>
}
/** para onde o bloco leva */
export function destino(e: Estado, b: Pick<Bloco, 'tipo' | 'id' | 'dia'>, data: string): string | null {
  if (b.tipo === 'ita') { if (b.dia === 6 && b.id.endsWith(':ita')) return 'ita/provas'; if (b.dia === 0 && b.id.endsWith(':ita')) return 'ita/erros'; const o = topicoDoIta(e, data); return o ? `topico/${o.t.id}` : 'ita' }
  if (b.tipo === 'estudos') { const o = continuar(e); return o ? `topico/${o.t.id}` : 'estudos' }
  return ({ treino: 'treino', aula: 'faculdade', facul: 'faculdade', espirito: 'espirito', casa: 'cuidados' } as Record<string, string>)[b.tipo] ?? (b.id.endsWith(':planejar') ? 'semana' : null)
}

interface Atrasado { id: string; texto: string; data: string; pend?: string; bloco?: Bloco; erro?: string }
export function atrasados(e: Estado, h: string): Atrasado[] {
  const xs: Atrasado[] = e.pendencias.filter(p => !p.feita && !p.largada && p.data && p.data < h).map(p => ({ id: p.id, texto: p.texto, data: p.data!, pend: p.id }))
  for (let i = 1; i <= 3; i++) {
    const d = mais(h, -i), x = e.dias[d]; if (!e.boasVindas || d < e.boasVindas || x?.corrido) continue
    for (const b of diaDe(e, d)) if (['ita', 'estudos', 'treino'].includes(b.tipo) && b.marca && !x?.feitos.includes(b.id) && !x?.largados?.includes(b.id)) xs.push({ id: `${d}:${b.id}`, texto: b.nome, data: d, bloco: b })
  }
  return xs.sort((a, b) => b.data.localeCompare(a.data)).slice(0, 3)
}

export function Hoje() {
  const e = useEstado(), agora = useAgora(), h = hoje(), t = useTema(), foco = useFoco(), dia = e.dias[h], feitos = dia?.feitos ?? [], blocos = useMemo(() => diaDe(e, h), [e, h]), min = agora.getHours() * 60 + agora.getMinutes()
  const [entrada, setEntrada] = useState(''), [rev, setRev] = useState<string[] | null>(null), [editar, setEd] = useState<string | null>(null), [frase, setFrase] = useState<string | null>(null), [mover, setMover] = useState<Atrasado | null>(null), [inteiro, setInteiro] = useState(false)
  const pend = e.pendencias.filter(p => !p.largada && (p.feita ? p.feita === h : !p.data || p.data === h)).sort((a, b) => (a.hora ?? (a.data ? '98' : '99')).localeCompare(b.hora ?? (b.data ? '98' : '99')))
  const doDia = pend.filter(p => p.data === h || p.feita === h), soltas = pend.filter(p => !p.data && !p.feita)
  const prazos = e.materias.flatMap(m => m.prazos.filter(p => p.data >= h && entre(h, p.data) <= 7 && !p.feito).map(p => ({ ...p, m }))), cuidados = cuidadosDe(e, h), erros = e.erros.filter(x => !x.refeito && x.volta && x.volta <= h).slice(0, 5)
  const marcas = blocos.filter(b => b.marca && !b.opcional), corrido = !!dia?.corrido, fezCurto = CURTOS.some(c => feitos.includes(c.id))
  const total = marcas.length + doDia.length + (corrido ? 1 : 0), prontos = marcas.filter(b => feitos.includes(b.id)).length + doDia.filter(p => p.feita).length + (corrido && fezCurto ? 1 : 0), cheia = total ? prontos / total : 0
  const agoraB = blocos.find(b => minutos(b.ini) <= min && min < minutos(b.fim)), prox = blocos.find(b => minutos(b.ini) > min && b.tipo !== 'pausa' && !feitos.includes(b.id)), destaque = agoraB && agoraB.marca && !feitos.includes(agoraB.id) ? agoraB : prox
  const tarde = agora.getHours() >= 22 || agora.getHours() < 5
  const humor: Humor = cheia === 1 ? 'festa' : foco ? 'foco' : tarde ? 'sono' : agoraB?.tipo === 'treino' ? 'treino' : agoraB && ['ita', 'estudos', 'facul', 'aula'].includes(agoraB.tipo) ? 'foco' : 'animada'
  const n = Number(h.slice(-2)), k: keyof typeof FALAS = cheia === 1 ? 'cheia' : h < e.config.inicio ? 'antes' : tarde ? (cheia < .3 && total > 0 && agora.getHours() >= 22 ? 'vazia' : 'sono') : humor === 'treino' ? 'treino' : humor === 'foco' ? 'foco' : agora.getHours() < 12 ? 'manha' : agora.getHours() < 18 ? 'tarde' : 'noite'
  const marcarBloco = (id: string) => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }), i = d.feitos.indexOf(id); if (i < 0) d.feitos.push(id); else d.feitos.splice(i, 1) })
  const concluirPend = (id: string) => mudar(x => { const p = x.pendencias.find(y => y.id === id); if (!p) return; if (p.feita) delete p.feita; else { p.feita = h; if (id === 'p-roupa') x.prontoTreino.roupa = h; if (id === 'p-academia') x.prontoTreino.academia = h } })
  const criar = () => { if (!entrada.trim()) return; const x = entender(entrada); mudar(y => { y.pendencias.push({ id: novoId(), ...x }) }); setEntrada(''); avisar(x.data ? `Guardei para ${relativa(x.data)}${x.hora ? `, ${falaHora(x.hora)}` : ''}.` : 'Guardei nas pendências.') }
  const resumo = resumoSemana(e, h), fila = paraHoje(e, h), atras = atrasados(e, h), real = fase(agora), cheiaEm = proxima(agora, .5), lido = entrada.trim() ? entender(entrada) : null
  const tiraAtrasado = (a: Atrasado, data?: string) => mudar(x => {
    if (a.pend) { const p = x.pendencias.find(y => y.id === a.pend)!; if (data) p.data = data; else p.largada = h; return }
    const d = (x.dias[a.data] ??= { feitos: [] }); (d.largados ??= []).push(a.bloco!.id)
    if (data) x.pendencias.push({ id: novoId(), texto: a.texto, data, de: a.bloco!.tipo })
  })
  const cheiaAntes = useRef(cheia), [festa, setFesta] = useState(false)
  useEffect(() => { const antes = cheiaAntes.current; cheiaAntes.current = cheia; if (cheia !== 1 || antes === 1) return; tocar('festa'); setFesta(true); const f = setTimeout(() => setFesta(false), 3200); return () => { clearTimeout(f); setFesta(false) } }, [cheia])
  const adiar = (id: string) => { const antes = e.pendencias.find(p => p.id === id)?.data; mudar(x => { x.pendencias.find(p => p.id === id)!.data = mais(h, 1) }); avisar('Ficou para amanhã.', () => mudar(x => { const p = x.pendencias.find(y => y.id === id); if (p) { if (antes) p.data = antes; else delete p.data } })) }
  const linhas = [...blocos.filter(b => inteiro || b.marca).map(b => ({ hora: b.ini, b, p: undefined })), ...doDia.filter(p => p.hora).map(p => ({ hora: p.hora!, p, b: undefined }))].sort((a, b) => a.hora.localeCompare(b.hora))
  const linhaPend = (p: (typeof pend)[number]) => <Desliza key={p.id} className={p.feita ? 'feito' : undefined} aoFazer={() => { tocar(p.feita ? 'desfeito' : 'feito'); concluirPend(p.id) }} aoAdiar={p.feita ? undefined : () => adiar(p.id)}><Marca nome={p.texto} feito={!!p.feita} aoMudar={() => concluirPend(p.id)} /><button type="button" className="item-texto" onClick={() => setEd(p.id)}>{p.texto}{p.de && <small>de outro dia</small>}</button></Desliza>
  const ed = e.pendencias.find(p => p.id === editar)

  return <>{festa && <Festa />}
    <section className="ceu">
      <Paisagem cena={t.cena} escuro={t.escuro} />{e.config.ar === 'ceu' && <Ar tipo={t.ar} />}
      <div className="ceu-data"><h1>{DIAS[diaSemana(h)]}</h1><p>{extenso(h)}</p><p className="ceu-tipo">{tipoDoDia(e, h)}</p></div>
      <div className="ceu-real" title={`${Math.round(real.luz * 100)}% iluminada`}><LuaReal data={agora} /><p>{real.nome}<small>cheia em {curta(`${cheiaEm.getFullYear()}-${String(cheiaEm.getMonth() + 1).padStart(2, '0')}-${String(cheiaEm.getDate()).padStart(2, '0')}`)}</small></p></div>
      {!e.config.esconderLuma && <div className="ceu-luma"><p className="balao">{frase ?? fala(k, n)}</p><Luma cheia={cheia} humor={humor} roupa={e.config.roupa === 'tema' ? t.roupa : e.config.roupa as never} tamanho={148} nome={e.config.nomeLuma} aoTocar={() => setFrase(fala('toque', Math.floor(Math.random() * 9)))} /></div>}
    </section>
    {destaque && <section className="destaque"><div><p>{destaque === agoraB ? 'Agora' : `A seguir, ${falaHora(destaque.ini)}`}</p><h2>{destaque.nome}</h2>{destaque.tipo === 'ita' && topicoDoIta(e, h) && diaSemana(h) > 0 && diaSemana(h) < 6 && <p>{topicoDoIta(e, h)!.t.nome}</p>}</div>{destino(e, destaque, h) && <button type="button" className="botao" onClick={() => ir(destino(e, destaque, h)!)}>Abrir</button>}</section>}

    {total > 0 && <Secao titulo={corrido ? 'Só o essencial' : 'Efemérides do dia'} acao={<span className="nota-p">{prontos} de {total}</span>}>
      {linhas.length > 0 && <ul className="dia">{linhas.map(({ b, p }) => p ? <li key={p.id} className={p.feita ? 'feito' : undefined}><time>{falaHora(p.hora!)}</time><button type="button" className="item-texto" onClick={() => setEd(p.id)}>{p.texto}</button><Marca nome={p.texto} feito={!!p.feita} aoMudar={() => concluirPend(p.id)} /></li>
        : <li key={b!.id} className={`${feitos.includes(b!.id) ? 'feito' : ''}${b!.marca ? '' : ' fundo'}${b === agoraB ? ' agora' : ''}`}><time>{falaHora(b!.ini)}</time>
          {destino(e, b!, h) ? <button type="button" className="item-texto" onClick={() => ir(destino(e, b!, h)!)}>{b!.nome}{b!.opcional && <small>se quiser</small>}{b!.solto && <small>até {falaHora(b!.fim)}</small>}</button> : <span className="item-texto">{b!.nome}</span>}
          {b!.marca && <Marca nome={b!.nome} feito={feitos.includes(b!.id)} aoMudar={() => marcarBloco(b!.id)} />}</li>)}</ul>}
      <button type="button" className="texto-botao" aria-expanded={inteiro} onClick={() => setInteiro(v => !v)}>{inteiro ? 'Mostrar só o que é para marcar' : 'Ver o dia inteiro, com trabalho e fretado'}</button>
      {corrido && <ul className="itens curto">{CURTOS.map(c => <li key={c.id} className={feitos.includes(c.id) ? 'feito' : undefined}><Marca nome={c.nome} feito={feitos.includes(c.id)} aoMudar={() => marcarBloco(c.id)} /><button type="button" className="item-texto" onClick={() => ir(c.tipo === 'treino' ? 'treino/curto' : destino(e, { tipo: 'ita', id: '1:x', dia: 1 }, h)!)}>{c.nome}</button></li>)}<li className="nota-p">Um dos dois basta.</li></ul>}
      {doDia.filter(p => !p.hora).length > 0 && <ul className="itens">{doDia.filter(p => !p.hora).map(linhaPend)}</ul>}
      {h >= e.config.inicio && <button type="button" className="texto-botao" onClick={() => mudar(x => { const d = (x.dias[h] ??= { feitos: [] }); d.corrido = !d.corrido })}><CloudMoon size={19} />{corrido ? 'Voltar ao dia completo' : 'Dia corrido: ficar só com o mínimo'}</button>}
    </Secao>}
    {h < e.config.inicio && <Secao titulo="Antes do começo"><p>A rotina começa em {extenso(e.config.inicio)}. Até lá, ficam só as suas pendências e datas.</p><button type="button" className="botao-2" onClick={() => mudar(x => { x.config.inicio = h })}>Começar hoje</button></Secao>}

    {(cuidados.length > 0 || prazos.length > 0 || erros.length > 0) && <Secao titulo="Também hoje"><ul className="itens">
      {prazos.map(p => <li key={p.id}><Marca nome={p.nome} feito={false} aoMudar={() => mudar(x => { for (const m of x.materias) for (const y of m.prazos) if (y.id === p.id) y.feito = h })} /><button type="button" className="item-texto" onClick={() => ir('faculdade')}>{p.nome}<small>{p.m.nome}, {relativa(p.data)}</small></button></li>)}
      {erros.map(x => <li key={x.id}><Marca nome={`Refazer: ${x.questao}`} feito={false} aoMudar={() => mudar(y => { y.erros.find(z => z.id === x.id)!.refeito = h })} /><button type="button" className="item-texto" onClick={() => ir('ita/erros')}>Refazer: {linha(x.questao)}<small>{x.tema}</small></button></li>)}
      {cuidados.map(c => <li key={c.id}><Marca nome={c.nome} feito={false} aoMudar={() => { const antes = c.ultima; mudar(x => { x.cuidados.find(y => y.id === c.id)!.ultima = h }); avisar('Feito! Já marquei a próxima vez.', () => mudar(x => { const y = x.cuidados.find(z => z.id === c.id)!; if (antes) y.ultima = antes; else delete y.ultima })) }} /><button type="button" className="item-texto" onClick={() => ir('cuidados')}>{c.nome}</button></li>)}
    </ul></Secao>}

    <Secao titulo="Pendências">
      <form className="rapida" onSubmit={x => { x.preventDefault(); criar() }}><input value={entrada} onChange={x => setEntrada(x.target.value)} aria-label="Nova pendência" placeholder="Ligar para a clínica sexta 14h" enterKeyHint="done" /><button className="botao" aria-label="Adicionar"><Plus size={22} /></button></form>
      {lido?.data && <p className="nota-p" aria-live="polite">{lido.texto}, {relativa(lido.data)}{lido.hora ? ` às ${falaHora(lido.hora)}` : ''}</p>}
      {soltas.length > 0 ? <ul className="itens">{soltas.map(linhaPend)}</ul> : <p className="nota-p">Nada solto por aqui.</p>}
    </Secao>

    {atras.length > 0 && <Secao titulo="Ficou para trás"><ul className="itens">{atras.map(a => <li key={a.id} className="atras"><p>{a.texto}<small>{relativa(a.data)}</small></p><div className="linha-botoes"><button type="button" className="botao-2" onClick={() => tiraAtrasado(a, h)}>Fazer hoje</button><button type="button" className="botao-2" onClick={() => setMover(a)}>Reagendar</button><button type="button" className="texto-botao" onClick={() => tiraAtrasado(a)}>Deixar pra lá</button></div></li>)}</ul></Secao>}

    {fila.length > 0 && <section className="revisao-chamada"><Sparkles size={24} /><div><h2>5 minutos com a {e.config.nomeLuma}</h2><p>{fila.length} {fila.length === 1 ? 'cartão pronto' : 'cartões prontos'}. Cabe no almoço ou no fretado.</p></div><button type="button" className="botao" onClick={() => setRev(fila)}>Revisar</button></section>}

    <section className="semana-resumo" aria-label="Resumo da semana"><p><b>{resumo.treinos}</b>{resumo.treinos === 1 ? 'treino' : 'treinos'}</p><p><b>{duracao(resumo.ita)}</b>de ITA</p><p><b>{resumo.topicos}</b>{resumo.topicos === 1 ? 'aula concluída' : 'aulas concluídas'}</p></section>

    {rev && <Folha titulo={`5 minutos com a ${e.config.nomeLuma}`} aoFechar={() => setRev(null)}><Revisao ids={rev} aoFim={() => setRev(null)} /></Folha>}
    {mover && <Folha titulo="Reagendar" aoFechar={() => setMover(null)}><p>{mover.texto}</p><div className="linha-botoes">{[1, 2, 3, 7].map(d => <button type="button" key={d} className="botao-2" onClick={() => { tiraAtrasado(mover, mais(h, d)); setMover(null) }}>{relativa(mais(h, d))}</button>)}</div><Campo nome="Outro dia"><input type="date" min={h} onChange={x => { if (x.target.value >= h) { tiraAtrasado(mover, x.target.value); setMover(null) } }} /></Campo></Folha>}
    {ed && <Folha titulo="Pendência" aoFechar={() => setEd(null)}><Campo nome="O que é"><textarea rows={2} defaultValue={ed.texto} onBlur={x => { const v = x.target.value.trim(); if (v) mudar(y => { y.pendencias.find(p => p.id === ed.id)!.texto = v }) }} /></Campo>
      <div className="dois"><Campo nome="Dia"><input type="date" value={ed.data ?? ''} onChange={x => mudar(y => { const p = y.pendencias.find(z => z.id === ed.id)!; if (x.target.value) p.data = x.target.value; else { delete p.data; delete p.hora } })} /></Campo><Campo nome="Hora"><input type="time" value={ed.hora ?? ''} onChange={x => mudar(y => { const p = y.pendencias.find(z => z.id === ed.id)!; if (x.target.value) { p.hora = x.target.value; p.data ??= h } else delete p.hora })} /></Campo></div>
      <button type="button" className="botao-2 cheio" onClick={() => { const antes = ed; setEd(null); mudar(x => { x.pendencias = x.pendencias.filter(p => p.id !== antes.id) }); avisar('Pendência apagada.', () => mudar(x => { x.pendencias.push(antes) })) }}>Apagar</button></Folha>}
  </>
}
