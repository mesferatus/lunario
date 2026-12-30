import { Bell, Droplet, Minus, Pencil, Pill, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { BarrasDoBem } from '../pecas/GraficoDoBem'
import { somar, Microfone } from '../pecas/Microfone'
import { avisar, Campo, CampoNumero, Chave, Folha, Marca, mostra, numero, PeEditar, Poucos, Secao, segurar } from '../pecas/Ui'
import { maisAgua } from '../pecas/Agua'
import { permitir } from '../lib/avisos'
import { beber, COMIDAS, dosesDo, horasDaAgua, litros, proteina, REFEICOES, refeicoesDo, tomar } from '../lib/bem'
import { DIAS, DIAS_CURTOS, falaHora, hoje, mais, relativa, SEMANA } from '../lib/datas'
import { mudar, novoId, useEstado } from '../lib/estado'
import { pc } from '../lib/versao'
import { ir } from '../lib/rota'
import type { Refeicao, Remedio } from '../lib/tipos'

const agoraHora = () => new Date().toTimeString().slice(0, 5)
const liberar = async () => { if (pc?.avisos) { avisar('No computador, ligue também “Avisar neste computador” em Ajustes, Lembretes.'); return true } if (await permitir().catch(() => false)) return true; avisar('O aparelho não liberou as notificações. Veja em Ajustes, Lembretes.'); return false }
function Copo({ parte }: { parte: number }) {
  const y = 92 - Math.min(1, parte) * 74
  return <svg className="copo" viewBox="0 0 80 100" aria-hidden="true"><defs><clipPath id="copo-c"><path d="M12 8H68L61 90Q60 94 56 94H24Q20 94 19 90Z" /></clipPath></defs><g clipPath="url(#copo-c)"><path className="copo-agua" d={`M-20 ${y}q10 -5 20 0t20 0 20 0 20 0 20 0 20 0V100H-20Z`} /></g><path className="copo-vidro" d="M12 8H68L61 90Q60 94 56 94H24Q20 94 19 90Z" /></svg>
}
function Agua() {
  const e = useEstado(), b = e.bem, h = hoje(), v = b.agua[h] ?? 0, [ed, setEd] = useState(false), l = b.lembraAgua, semana = Array.from({ length: 7 }, (_, i) => mais(h, i - 6))
  const mudaL = (p: Partial<NonNullable<typeof l>>) => mudar(x => { if (x.bem.lembraAgua) Object.assign(x.bem.lembraAgua, p) })
  return <Secao titulo="Água" acao={<button type="button" className="texto-botao" onClick={() => setEd(true)}>Meta e lembrete</button>}>
    <div className="agua"><Copo parte={v / b.metaAgua} /><div><b>{litros(v)}</b><span>de {litros(b.metaAgua)}</span><div className="linha-botoes"><button type="button" className="botao" onClick={() => maisAgua(b.copo)}><Plus size={18} />{litros(b.copo)}</button><button type="button" className="icone" aria-label={`Tirar ${litros(b.copo)}`} disabled={!v} onClick={() => mudar(x => beber(x, h, -x.bem.copo))}><Minus size={20} /></button></div></div></div>
    {semana.some(d => d !== h && b.agua[d]) && <BarrasDoBem nome="Água nos últimos 7 dias" itens={semana.map(d => ({ data: d, v: b.agua[d] ?? 0 }))} meta={b.metaAgua} fala={litros} />}
    {ed && <Folha titulo="Água" aoFechar={() => setEd(false)}><div className="dois"><Campo nome="Meta do dia"><CampoNumero nome="Meta de água" sufixo="ml" valor={b.metaAgua} aoMudar={n => { if (n && n >= 200) mudar(x => { x.bem.metaAgua = Math.round(n) }) }} /></Campo><Campo nome="Meu copo"><CampoNumero nome="Tamanho do copo" sufixo="ml" valor={b.copo} aoMudar={n => { if (n && n >= 30) mudar(x => { x.bem.copo = Math.round(n) }) }} /></Campo></div>
      <p className="nota-p">2 litros é só um ponto de partida. Se alguém da saúde te passou outra quantidade, use a dela.</p>
      <Chave nome="Lembrete leve" sub="Um toque discreto, que para quando você bate a meta" on={!!l} aoMudar={v => void (async () => { if (v && !await liberar()) return; mudar(x => { if (v) x.bem.lembraAgua = { ini: '09:00', fim: '20:00', cada: 120 }; else delete x.bem.lembraAgua }) })()} />
      {l && <><div className="tres"><Campo nome="Das"><input type="time" value={l.ini} onChange={x => { if (x.target.value) mudaL({ ini: x.target.value }) }} /></Campo><Campo nome="Até"><input type="time" value={l.fim} onChange={x => { if (x.target.value) mudaL({ fim: x.target.value }) }} /></Campo><Campo nome="A cada"><select value={l.cada} onChange={x => mudaL({ cada: +x.target.value })}>{[60, 90, 120, 180, 240].map(n => <option key={n} value={n}>{n === 90 ? '1h30' : `${n / 60}h`}</option>)}</select></Campo></div><p className="nota-p">Toca às {horasDaAgua(l).map(falaHora).join(', ') || 'nenhuma hora: confira o começo e o fim'}.</p></>}</Folha>}</Secao>
}

function EditarRemedio({ r, fechar }: { r: Remedio; fechar: () => void }) {
  const novo = !useEstado().bem.remedios.some(x => x.id === r.id), [v, setV] = useState(r), muda = (p: Partial<Remedio>) => setV(x => ({ ...x, ...p })), dias = v.dias ?? []
  const salvar = () => { const nome = v.nome.trim(), horas = [...new Set(v.horas.filter(Boolean))].sort(); if (!nome) return avisar('Escreva o nome.'); if (!horas.length) return avisar('Escolha pelo menos um horário.'); const pronto: Remedio = { ...v, nome, horas }; if (!pronto.dose?.trim()) delete pronto.dose; if (!dias.length || dias.length === 7) delete pronto.dias; if (!pronto.ate) delete pronto.ate; mudar(x => { const i = x.bem.remedios.findIndex(y => y.id === v.id); if (i < 0) x.bem.remedios.push(pronto); else x.bem.remedios[i] = pronto }); fechar() }
  const apagar = () => { mudar(x => { x.bem.remedios = x.bem.remedios.filter(y => y.id !== r.id) }); fechar(); avisar(`“${r.nome}” apagado.`, () => mudar(x => { x.bem.remedios.push(r) })) }
  return <Folha titulo={novo ? 'Novo remédio ou vitamina' : 'Editar'} lado aoFechar={fechar} rodape={<PeEditar apagar={novo ? undefined : apagar} cancelar={fechar} salvar={salvar} />}>
    <Campo nome="Nome"><input value={v.nome} maxLength={60} onChange={x => muda({ nome: x.target.value })} placeholder="Vitamina D" /></Campo><Campo nome="Quanto tomar" sub="Como está na receita"><input value={v.dose ?? ''} maxLength={60} onChange={x => muda({ dose: x.target.value })} placeholder="1 cápsula" /></Campo>
    <div className="grupo"><span>Horários</span>{v.horas.map((h, i) => <div key={i} className="hora-linha"><input type="time" aria-label={`Horário ${i + 1}`} value={h} onChange={x => muda({ horas: v.horas.map((y, k) => k === i ? x.target.value : y) })} />{v.horas.length > 1 && <button type="button" className="icone" aria-label={`Tirar o horário ${i + 1}`} onClick={() => muda({ horas: v.horas.filter((_, k) => k !== i) })}><Trash2 size={18} /></button>}</div>)}{v.horas.length < 6 && <button type="button" className="texto-botao" onClick={() => muda({ horas: [...v.horas, ''] })}><Plus size={17} />Outro horário</button>}</div>
    <div className="grupo"><span>Dias</span><div className="chips" role="group" aria-label="Dias"><button type="button" aria-pressed={!dias.length} onClick={() => muda({ dias: [] })}>Todo dia</button>{SEMANA.map(d => <button type="button" key={d} aria-pressed={dias.includes(d)} aria-label={DIAS[d]} onClick={() => muda({ dias: dias.includes(d) ? dias.filter(x => x !== d) : [...dias, d] })}>{DIAS_CURTOS[d]}</button>)}</div></div>
    <Campo nome="Tomar até" sub="Deixe vazio se não tem data para parar"><input type="date" min={v.desde} value={v.ate ?? ''} onChange={x => muda({ ate: x.target.value })} /></Campo>
    <Chave nome="Lembrar na hora" sub="A tela bloqueada não mostra o nome" on={!!v.avisar} aoMudar={on => void (async () => { if (on && !await liberar()) return; muda({ avisar: on }) })()} /></Folha>
}
function Remedios() {
  const e = useEstado(), b = e.bem, h = hoje(), ds = dosesDo(b, h), [ed, setEd] = useState<Remedio | null>(null), agora = agoraHora(), novo = () => setEd({ id: novoId(), nome: '', horas: ['08:00'], desde: h }), outros = b.remedios.filter(r => !ds.some(d => d.r.id === r.id))
  return <Secao titulo="Remédios e vitaminas" acao={ds.length > 0 && <small>{ds.filter(d => d.tomou).length} de {ds.length} hoje</small>}>
    {ds.length > 0 ? <ul className="itens">{ds.map(d => <li key={d.chave} className={d.tomou ? 'feito' : undefined} {...segurar(d.r.nome, () => [{ nome: 'Editar', icone: <Pencil size={17} />, faz: () => setEd(d.r) }])}><Marca nome={`${d.r.nome}, ${falaHora(d.hora)}`} feito={!!d.tomou} aoMudar={() => mudar(x => tomar(x, h, d.chave, agoraHora()))} /><button type="button" className="item-texto" onClick={() => setEd(d.r)}>{d.r.nome}<small className={!d.tomou && d.hora <= agora ? 'agora' : undefined}>{[falaHora(d.hora), d.r.dose, d.tomou ? `tomou às ${falaHora(d.tomou)}` : d.hora <= agora ? 'já passou da hora' : ''].filter(Boolean).join(' · ')}</small></button>{d.r.avisar && <Bell size={16} aria-label="com lembrete" />}</li>)}</ul>
      : <p className="nota-p">{b.remedios.length ? 'Nada para tomar hoje.' : 'Guarde aqui o que você toma e em que horário. O app só lembra: a dose é sempre a da sua receita.'}</p>}
    {outros.length > 0 && <Poucos nome="outros remédios" classe="itens" n={2} itens={outros.map(r => <li key={r.id}><Pill size={18} aria-hidden="true" /><button type="button" className="item-texto" onClick={() => setEd(r)}>{r.nome}<small>{r.ate && r.ate < h ? 'terminado' : `volta ${r.dias?.map(d => DIAS_CURTOS[d]).join(', ') ?? relativa(r.desde)}`}</small></button></li>)} />}
    <button type="button" className="botao-2" onClick={novo}><Plus size={18} />Adicionar</button>{ed && <EditarRemedio key={ed.id} r={ed} fechar={() => setEd(null)} />}</Secao>
}

const qualAgora = (): Refeicao['qual'] => { const h = new Date().getHours(); return h < 10 ? 'cafe' : h < 15 ? 'almoco' : h < 18 ? 'lanche' : h < 22 ? 'jantar' : 'ceia' }
function EditarRefeicao({ r, fechar }: { r: Refeicao; fechar: () => void }) {
  const nova = !useEstado().bem.refeicoes.some(x => x.id === r.id), [v, setV] = useState(r), [prot, setP] = useState(r.prot === undefined ? '' : mostra(r.prot))
  const soma = (nome: string, g: number) => { setV(x => ({ ...x, texto: somar(x.texto, x.texto.trim() ? `+ ${nome}` : nome) })); setP(p => mostra((numero(p) ?? 0) + g)) }
  const salvar = () => { const texto = v.texto.trim(); if (!texto) return avisar('Escreva o que você comeu.'); const p = numero(prot), pronta: Refeicao = { ...v, texto }; if (p !== undefined && prot.trim()) pronta.prot = p; else delete pronta.prot; mudar(x => { const i = x.bem.refeicoes.findIndex(y => y.id === v.id); if (i < 0) x.bem.refeicoes.push(pronta); else x.bem.refeicoes[i] = pronta }); fechar() }
  const apagar = () => { mudar(x => { x.bem.refeicoes = x.bem.refeicoes.filter(y => y.id !== r.id) }); fechar(); avisar('Refeição apagada.', () => mudar(x => { x.bem.refeicoes.push(r) })) }
  return <Folha titulo={nova ? 'Anotar refeição' : 'Editar refeição'} lado aoFechar={fechar} rodape={<PeEditar apagar={nova ? undefined : apagar} cancelar={fechar} salvar={salvar} />}>
    <div className="chips" role="group" aria-label="Qual refeição">{REFEICOES.map(([k, n]) => <button type="button" key={k} aria-pressed={v.qual === k} onClick={() => setV(x => ({ ...x, qual: k }))}>{n}</button>)}</div>
    <Campo nome="O que você comeu"><textarea rows={3} value={v.texto} onChange={x => setV({ ...v, texto: x.target.value })} placeholder="Arroz, feijão, frango e salada" /></Campo><Microfone dica="Arroz, feijão, frango e salada" aoTexto={t => setV(x => ({ ...x, texto: somar(x.texto, t) }))} />
    <Campo nome="Proteína" sub="Opcional e aproximada"><span className="numero"><input inputMode="decimal" aria-label="Proteína" value={prot} onChange={x => setP(x.target.value)} /><i>g</i></span></Campo>
    <details className="dobra"><summary>Somar pela comida</summary><div className="chips comidas">{COMIDAS.map(([n, g]) => <button type="button" key={n} onClick={() => soma(n, g)}>{n} <small>{g} g</small></button>)}</div><p className="nota-p">Valores arredondados, para ter uma noção. A quantidade muda com a marca e o preparo.</p></details>
    <Campo nome="Dia"><input type="date" max={hoje()} value={v.data} onChange={x => { if (x.target.value) setV({ ...v, data: x.target.value }) }} /></Campo></Folha>
}
function Refeicoes() {
  const e = useEstado(), b = e.bem, h = hoje(), xs = refeicoesDo(b, h), g = proteina(xs), [ed, setEd] = useState<Refeicao | null>(null), [meta, setM] = useState(false), ordem = (r: Refeicao) => REFEICOES.findIndex(q => q[0] === r.qual), nome = (r: Refeicao) => REFEICOES[ordem(r)][1], antes = [...b.refeicoes].filter(r => r.data < h).reverse().slice(0, 12)
  return <Secao titulo="Refeições" acao={<button type="button" className="texto-botao" onClick={() => setM(true)}>{b.metaProt ? 'Meta' : 'Meta de proteína'}</button>}>
    {(g > 0 || b.metaProt) && <div className="prot"><b>{mostra(g, 0)} g</b><span>de proteína hoje{b.metaProt ? `, de ${b.metaProt} g` : ''}</span>{b.metaProt && <div className="barra" role="progressbar" aria-label="Proteína de hoje" aria-valuemin={0} aria-valuemax={b.metaProt} aria-valuenow={Math.min(g, b.metaProt)}><span style={{ width: `${Math.min(100, g / b.metaProt * 100)}%` }} /></div>}</div>}
    {xs.length > 0 ? <ul className="itens">{[...xs].sort((a, c) => ordem(a) - ordem(c)).map(r => <li key={r.id}><button type="button" className="item-texto" onClick={() => setEd(r)}>{r.texto}<small>{nome(r)}{r.prot !== undefined && ` · ${mostra(r.prot, 0)} g de proteína`}</small></button></li>)}</ul> : <p className="nota-p">Uma linha por refeição já basta. Sem contar calorias.</p>}
    <button type="button" className="botao-2" onClick={() => setEd({ id: novoId(), data: h, qual: qualAgora(), texto: '' })}><Plus size={18} />Anotar refeição</button>
    {antes.length > 0 && <details className="dobra"><summary>Dias anteriores</summary><Poucos nome="refeições anteriores" classe="itens" n={4} itens={antes.map(r => <li key={r.id}><button type="button" className="item-texto" onClick={() => setEd(r)}>{r.texto}<small>{relativa(r.data)}, {nome(r).toLowerCase()}</small></button></li>)} /></details>}
    {ed && <EditarRefeicao key={ed.id} r={ed} fechar={() => setEd(null)} />}
    {meta && <Folha titulo="Meta de proteína" aoFechar={() => setM(false)}><Campo nome="Gramas por dia" sub="Deixe vazio para não usar meta"><CampoNumero nome="Meta de proteína" sufixo="g" valor={b.metaProt} aoMudar={n => mudar(x => { if (n) x.bem.metaProt = Math.round(n); else delete x.bem.metaProt })} /></Campo><p className="nota-p">O melhor número é o que uma nutricionista te passar.</p></Folha>}</Secao>
}
export function Bem() { return <><Agua /><Remedios /><Refeicoes /></> }

/** em Hoje, só para quem usa: a próxima dose e o copo de água à mão */
export function FaixaBem() {
  const e = useEstado(), b = e.bem, h = hoje(), falta = dosesDo(b, h).filter(d => !d.tomou), usa = !!b.lembraAgua || Object.keys(b.agua).length > 0; if (!usa && !falta.length) return null
  return <section className="faixa-bem">{falta[0] && <div><Marca nome={`${falta[0].r.nome}, ${falaHora(falta[0].hora)}`} feito={false} aoMudar={() => mudar(x => tomar(x, h, falta[0].chave, agoraHora()))} /><button type="button" className="item-texto" onClick={() => ir('cuidados/bem')}>{falta[0].r.nome}<small>{falaHora(falta[0].hora)}{falta.length > 1 && `, e mais ${falta.length - 1} hoje`}</small></button></div>}
    {usa && <div><Droplet size={22} aria-hidden="true" /><button type="button" className="item-texto" onClick={() => ir('cuidados/bem')}>{litros(b.agua[h] ?? 0)}<small>de {litros(b.metaAgua)} de água</small></button><button type="button" className="botao-2" aria-label={`Beber ${litros(b.copo)}`} onClick={() => maisAgua(b.copo)}><Plus size={18} />{litros(b.copo)}</button></div>}</section>
}
