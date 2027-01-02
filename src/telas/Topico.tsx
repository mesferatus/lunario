import { ALargeSmall, BookOpen, Plus, Timer, ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Luma } from '../pecas/Luma'
import { Anotar, limpar } from '../pecas/Anotar'
import { Cartoes } from '../pecas/Cartoes'
import { BotaoDuvida, EscreverCartao, Grifavel } from '../pecas/Caderno'
import { Constelacao } from '../pecas/Constelacao'
import { Exercicios } from '../pecas/Exercicios'
import { comecarFoco } from '../pecas/Foco'
import { Videos } from '../pecas/Video'
import { Abas, avisar, Folha, Marca, Secao, SecaoQueAbre, Titulo, Vazio } from '../pecas/Ui'
import { contaLinks, Fontes, ListaLinks, TextoELinks } from '../pecas/Links'
import { feito, ITA, NOMES, partesNaOrdem, seguinte, TOPICOS, useNotas, type Onde } from '../lib/conteudo'
import { blocos, linha, Pedacos, Texto } from '../lib/texto'
import { hoje } from '../lib/datas'
import { mudarDaqui, useDaqui } from '../lib/aparelho'
import { mudar, marcar, useEstado } from '../lib/estado'
import { imprimir } from '../lib/nativo'
import { ir, trocar } from '../lib/rota'
import { useTema } from '../lib/tema'

export const LETRAS = [.9, 1, 1.15, 1.32]
const plural = (n: number) => n ? `${n} ${n === 1 ? 'link' : 'links'}` : ''
/** daqui para baixo a anotação passa do essencial */
const FUNDO = /^\W*aprofundamento/i
const NOTION = 'https://app.notion.com/p/'

export function Nota({ md, parte, corrida }: { md: string; parte?: 'essencial' | 'fundo'; corrida?: boolean }) {
  const bs = useMemo(() => { const xs = blocos(md), i = xs.findIndex(b => FUNDO.test(b.titulo ?? '')); return !parte || i < 1 ? xs : parte === 'fundo' ? xs.slice(i).map(b => ({ ...b, titulo: b.titulo?.replace(/^aprofundamento:\s*(.)/i, (_, c: string) => c.toUpperCase()) })) : xs.slice(0, i) }, [md, parte])
  const inteira = !!useDaqui().notaInteira, partes = useMemo(() => bs.reduce<(typeof bs)[]>((s, b) => { if (b.titulo || !s.length) s.push([b]); else s.at(-1)!.push(b); return s }, []), [bs])
  const bloco = (b: (typeof bs)[number], i: number) => <div key={i} className={`bloco bloco-${b.tipo}`}>{b.titulo && <h3>{linha(b.titulo)}</h3>}<Pedacos ps={b.ps} /></div>
  // texto curto ou modo de leitura: tudo aberto. Texto longo: uma parte por vez, e a escolha fica guardada
  if (corrida || partes.length < 5) return <div className="nota">{bs.map(bloco)}</div>
  return <div className="nota nota-partes" key={`${parte}${inteira}`}><div className="nota-cab"><small>{partes.length} partes</small><button type="button" className="texto-botao" onClick={() => mudarDaqui({ notaInteira: !inteira })}>{inteira ? 'Ver por partes' : 'Abrir tudo'}</button></div>
    {inteira ? bs.map(bloco) : partes.map((g, i) => <details key={i} className={`parte parte-${g[0].tipo}`} open={!i || undefined}><summary><h3>{g[0].titulo ? linha(g[0].titulo) : 'Para começar'}</h3><ChevronDown size={18} aria-hidden="true" /></summary><div className="bloco">{g.map((b, k) => <Pedacos key={k} ps={b.ps} />)}</div></details>)}</div>
}

export function Topico({ id, aba }: { id: string; aba?: string }) {
  const o = TOPICOS.get(id)
  return o ? <Tela key={id} o={o} aba={aba} /> : <Vazio acao={<button type="button" className="botao" onClick={() => ir('estudos')}>Ver os estudos</button>}>Este tópico não existe mais no conteúdo.</Vazio>
}
const PARTES: [string, string][] = [['videos', 'Vídeos'], ['anotacoes', 'Anotações'], ['cartoes', 'Cartões'], ['exercicios', 'Exercícios'], ['minhas', 'Minhas']]
function Tela({ o, aba: pedida }: { o: Onde; aba?: string }) {
  const e = useEstado(), { t, m, p } = o, notas = useNotas(p.id), tema = useTema(), [leitura, setL] = useState(false), [parte, setParte] = useState<'essencial' | 'fundo'>('essencial'), aba = PARTES.some(p => p[0] === pedida) ? pedida! : 'videos', md = notas?.[t.id], temFundo = useMemo(() => !!md && blocos(md).some(b => FUNDO.test(b.titulo ?? '')), [md]), [fim, setF] = useState(false), [nc, setNc] = useState(false), meus = e.meusCartoes[t.id] ?? [], pronto = feito(e, t)
  useEffect(() => { mudar(x => { x.ultimoTopico = t.id }) }, [t.id])
  const prox = seguinte(e, p.id === 'ita' ? [ITA] : partesNaOrdem(e), t.id), cs50 = /CS50x/.test(t.aulas.map(a => a.nota).join() + m.intro) ? t.aulas.flatMap(a => a.nota?.match(/aula (\d+)/)?.[1] ?? []) : []
  const notion = [...m.notion, ...t.notion], seguinteAba = PARTES[PARTES.findIndex(p => p[0] === aba) + 1] as [string, string] | undefined
  const letra = () => mudar(x => { x.config.letra = LETRAS[(LETRAS.indexOf(x.config.letra) + 1) % LETRAS.length] ?? 1 })
  const concluir = () => { if (pronto) { marcar(`topico:${t.id}`, hoje()); avisar('Tópico reaberto.'); return } marcar(`topico:${t.id}`, hoje()); setF(true) }
  const nota = md !== undefined ? <Grifavel onde={`topico/${t.id}/anotacoes`} cartao={t.id}><Nota md={md} corrida={leitura} parte={!leitura && temFundo ? parte : undefined} /></Grifavel> : <p className="nota-p">Abrindo a anotação…</p>
  if (leitura) return <div className="leitura" style={{ ['--letra' as string]: e.config.letra }}><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => setL(false)}>Sair da leitura</button><button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button><button type="button" className="botao-2" onClick={() => imprimir(t.nome)}>PDF</button></div><h1>{t.nome}</h1><p className="frase">{linha(t.frase)}</p>{nota}{e.notas[t.id]?.html && <section className="nota"><h2>Minhas anotações</h2><div className="anotar-texto" dangerouslySetInnerHTML={{ __html: limpar(e.notas[t.id].html) }} /></section>}</div>
  return <article className="topico" style={{ ['--letra' as string]: e.config.letra }}>
    <Titulo volta={p.id === 'ita' ? 'ita' : 'estudos'} sub={`${NOMES[p.id]} · ${m.cod}. ${m.nome}`} acao={<button type="button" className="icone" aria-label="Começar 25 min de foco" onClick={() => comecarFoco(p.id === 'ita' ? 'ita' : 'estudos', t.nome, 25)}><Timer size={22} /></button>}>{t.nome}</Titulo>
    <p className="frase">{linha(t.frase)}</p>
    <Abas nome="Partes da aula" atual={aba} aoMudar={k => { trocar(`topico/${t.id}/${k}`) }} itens={PARTES} />
    {aba === 'videos' && <>
    <Secao titulo="Vídeos"><Videos topico={t.id} videos={t.videos} />
      {t.extras.length > 0 && <details className="dobra"><summary>Quero ver mais ({t.extras.length})</summary><Videos topico={t.id} videos={t.extras} tipo="Extra" /></details>}
      {t.aulas.length > 0 && <details className="dobra"><summary>Aula inteira, de 1h a 2h30 ({t.aulas.length})</summary><Videos topico={t.id} videos={t.aulas} tipo="Aula" /></details>}
      {t.guias && !contaLinks(t.guias) && <div className="guias"><Texto md={t.guias} /></div>}</Secao>
    {t.checks.length > 0 && <Secao titulo="Passos"><ul className="itens">{t.checks.map(c => { const k = `item:${t.id}:${c.id}`; return <li key={c.id}><Marca nome={c.t} feito={!!e.checks[k]} aoMudar={() => marcar(k, hoje())} /><span>{linha(c.t)}</span></li> })}</ul></Secao>}
    {(cs50.length > 0 || contaLinks(t.guias ?? '') > 0) && <SecaoQueAbre titulo="Links desta aula" resumo={plural(cs50.length * 2 + contaLinks(t.guias ?? ''))}>{contaLinks(t.guias ?? '') > 0 && <TextoELinks md={t.guias} />}<ListaLinks itens={cs50.flatMap(n => [{ nome: `CS50x, semana ${n}: aula`, url: `https://cs50.harvard.edu/x/weeks/${n}/` }, { nome: `CS50x, semana ${n}: exercícios`, url: `https://cs50.harvard.edu/x/psets/${n}/` }])} /></SecaoQueAbre>}
    </>}
    {aba === 'anotacoes' && <><Secao titulo="Anotações" acao={<span className="linha-botoes"><button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button><button type="button" className="icone" onClick={() => { setL(true); scrollTo(0, 0) }} aria-label="Modo de leitura"><BookOpen size={21} /></button></span>}>
      {temFundo && <Abas nome="Profundidade" atual={parte} aoMudar={k => setParte(k as 'essencial')} itens={[['essencial', 'Essencial'], ['fundo', 'Aprofundamento']]} />}{nota}
      {temFundo && parte === 'essencial' && <button type="button" className="botao-2 cheio" onClick={() => { setParte('fundo'); document.querySelector('.abas')?.scrollIntoView({ block: 'start' }) }}>Continuar no aprofundamento</button>}<BotaoDuvida onde={`topico/${t.id}/anotacoes`} /></Secao>
    {(notion.length > 0 || t.fontes) && <SecaoQueAbre titulo="Links e fontes" resumo={plural(notion.length + contaLinks(t.fontes ?? '')) || 'De onde veio a anotação'}>{notion.length > 0 && <><h3 className="sub">Para aprofundar, no seu Notion</h3><ListaLinks itens={notion.map((n, i) => ({ nome: `Capítulo ${i + 1}`, url: NOTION + n }))} /></>}{t.fontes && <><h3 className="sub">Fontes</h3><Fontes s={t.fontes} /></>}</SecaoQueAbre>}
    </>}
    {aba === 'cartoes' && <Secao titulo="Cartões" acao={<button type="button" className="texto-botao" onClick={() => setNc(true)}><Plus size={18} />Criar</button>}><Cartoes key={meus.length} cartoes={[...t.cartoes, ...meus]} />{meus.length > 0 && <button type="button" className="texto-botao" onClick={() => ir('caderno/cartoes')}>Mudar os meus cartões</button>}{nc && <EscreverCartao topico={t.id} aoFechar={() => setNc(false)} />}</Secao>}
    {aba === 'exercicios' && <Secao titulo="Exercícios"><Exercicios o={o} /></Secao>}{aba === 'exercicios' && t.depois && <SecaoQueAbre titulo="Depois desta aula" resumo={plural(contaLinks(t.depois)) || 'Para seguir adiante'}><TextoELinks md={t.depois} /></SecaoQueAbre>}
    {aba === 'minhas' && <Secao titulo="Minhas anotações"><Anotar id={t.id} /></Secao>}
    <div className="concluir"><div className={seguinteAba ? 'par' : undefined}><button type="button" className={pronto || seguinteAba ? 'botao-2 cheio' : 'botao cheio'} onClick={concluir}>{pronto ? 'Reabrir este tópico' : 'Concluir tópico'}</button>{seguinteAba && <button type="button" className="botao cheio" onClick={() => { trocar(`topico/${t.id}/${seguinteAba[0]}`); scrollTo(0, 0) }}>Ir para {seguinteAba[1].toLowerCase()}</button>}</div>
      {pronto && prox && <button type="button" className="botao cheio" onClick={() => ir(`topico/${prox.t.id}`)}>Próximo: {prox.t.nome}</button>}</div>
    {fim && <Folha titulo="Mais uma estrela no céu" aoFechar={() => setF(false)}><div className="festa">{!e.config.esconderLuma && <Luma humor="festa" roupa={tema.roupa} tamanho={150} nome={e.config.nomeLuma} />}<Constelacao m={m} tamanho={130} nova /><p>Você concluiu <b>{t.nome}</b>.</p>
      {prox && <button type="button" className="botao cheio" onClick={() => { setF(false); ir(`topico/${prox.t.id}`) }}>Próximo: {prox.t.nome}</button>}<button type="button" className="botao-2 cheio" onClick={() => setF(false)}>Ficar por aqui</button></div></Folha>}
  </article>
}
