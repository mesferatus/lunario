import { ALargeSmall, BookOpen, Timer } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Luma } from '../pecas/Luma'
import { Anotar } from '../pecas/Anotar'
import { Cartoes } from '../pecas/Cartoes'
import { Constelacao } from '../pecas/Constelacao'
import { Exercicios } from '../pecas/Exercicios'
import { comecarFoco } from '../pecas/Foco'
import { Videos } from '../pecas/Video'
import { avisar, Folha, Marca, Secao, Titulo, Vazio } from '../pecas/Ui'
import { feito, ITA, NOMES, partesNaOrdem, seguinte, TOPICOS, useNotas, type Onde } from '../lib/conteudo'
import { blocos, linha, Pedacos, Texto } from '../lib/texto'
import { hoje } from '../lib/datas'
import { mudar, marcar, useEstado } from '../lib/estado'
import { ir } from '../lib/rota'
import { useTema } from '../lib/tema'

export const LETRAS = [.9, 1, 1.15, 1.32]
const NOTION = 'https://app.notion.com/p/'

export function Nota({ md }: { md: string }) {
  const bs = useMemo(() => blocos(md), [md])
  return <div className="nota">{bs.map((b, i) => <div key={i} className={`bloco bloco-${b.tipo}`}>{b.titulo && <h3>{linha(b.titulo)}</h3>}<Pedacos ps={b.ps} /></div>)}</div>
}

export function Topico({ id }: { id: string }) {
  const o = TOPICOS.get(id)
  return o ? <Tela key={id} o={o} /> : <Vazio acao={<button type="button" className="botao" onClick={() => ir('estudos')}>Ver os estudos</button>}>Este tópico não existe mais no conteúdo.</Vazio>
}
function Tela({ o }: { o: Onde }) {
  const e = useEstado(), { t, m, p } = o, notas = useNotas(p.id), tema = useTema(), [leitura, setL] = useState(false), [fim, setF] = useState(false), pronto = feito(e, t)
  useEffect(() => { mudar(x => { x.ultimoTopico = t.id }) }, [t.id])
  const prox = seguinte(e, p.id === 'ita' ? [ITA] : partesNaOrdem(e), t.id), cs50 = /CS50x/.test(t.aulas.map(a => a.nota).join() + m.intro) ? t.aulas.flatMap(a => a.nota?.match(/aula (\d+)/)?.[1] ?? []) : []
  const letra = () => mudar(x => { x.config.letra = LETRAS[(LETRAS.indexOf(x.config.letra) + 1) % LETRAS.length] ?? 1 })
  const concluir = () => { if (pronto) { marcar(`topico:${t.id}`, hoje()); avisar('Tópico reaberto.'); return } marcar(`topico:${t.id}`, hoje()); setF(true) }
  const nota = notas ? <Nota md={notas[t.id]} /> : <p className="nota-p">Abrindo a anotação…</p>
  if (leitura) return <div className="leitura" style={{ ['--letra' as string]: e.config.letra }}><div className="leitura-topo"><button type="button" className="botao-2" onClick={() => setL(false)}>Sair da leitura</button><button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button></div><h1>{t.nome}</h1><p className="frase">{linha(t.frase)}</p>{nota}</div>
  return <article className="topico" style={{ ['--letra' as string]: e.config.letra }}>
    <Titulo volta={p.id === 'ita' ? 'ita' : 'estudos'} sub={`${NOMES[p.id]} · ${m.cod}. ${m.nome}`} acao={<button type="button" className="icone" aria-label="Começar 25 min de foco" onClick={() => comecarFoco(p.id === 'ita' ? 'ita' : 'estudos', t.nome, 25)}><Timer size={22} /></button>}>{t.nome}</Titulo>
    <p className="frase">{linha(t.frase)}</p>
    <Secao titulo="Vídeos"><Videos topico={t.id} videos={t.videos} />
      {t.extras.length > 0 && <details className="dobra"><summary>Quero ver mais ({t.extras.length})</summary><Videos topico={t.id} videos={t.extras} tipo="Extra" /></details>}
      {t.aulas.length > 0 && <details className="dobra"><summary>Aula inteira, de 1h a 2h30 ({t.aulas.length})</summary><Videos topico={t.id} videos={t.aulas} tipo="Aula" /></details>}
      {cs50.length > 0 && <p className="nota-p">No site do CS50x: {cs50.map(n => <span key={n}>semana {n} (<a href={`https://cs50.harvard.edu/x/weeks/${n}/`} target="_blank" rel="noopener noreferrer">aula</a> e <a href={`https://cs50.harvard.edu/x/psets/${n}/`} target="_blank" rel="noopener noreferrer">exercícios</a>) </span>)}</p>}
      {t.guias && <div className="guias"><Texto md={t.guias} /></div>}</Secao>
    {t.checks.length > 0 && <Secao titulo="Passos"><ul className="itens">{t.checks.map(c => { const k = `item:${t.id}:${c.id}`; return <li key={c.id}><Marca nome={c.t} feito={!!e.checks[k]} aoMudar={() => marcar(k, hoje())} /><span>{linha(c.t)}</span></li> })}</ul></Secao>}
    <Secao titulo="Anotação" acao={<span className="linha-botoes"><button type="button" className="icone" onClick={letra} aria-label="Mudar o tamanho da letra"><ALargeSmall size={24} /></button><button type="button" className="icone" onClick={() => { setL(true); scrollTo(0, 0) }} aria-label="Modo de leitura"><BookOpen size={21} /></button></span>}>{nota}</Secao>
    <Secao titulo="Cartões"><Cartoes cartoes={t.cartoes} /></Secao>
    <Secao titulo="Exercícios"><Exercicios o={o} />{t.depois && <div className="guias"><Texto md={t.depois} /></div>}</Secao>
    <Secao titulo="Minhas anotações"><Anotar id={t.id} /></Secao>
    {(m.notion.length > 0 || t.notion.length > 0) && <p className="nota-p">Para aprofundar, no seu Notion: {[...m.notion, ...t.notion].map((n, i) => <a key={n} href={NOTION + n} target="_blank" rel="noopener noreferrer">{i ? ' · ' : ''}capítulo {i + 1}</a>)}</p>}
    {t.fontes && <p className="nota-p fontes">Fontes: {linha(t.fontes)}</p>}
    <div className="concluir"><button type="button" className={pronto ? 'botao-2 cheio' : 'botao cheio'} onClick={concluir}>{pronto ? 'Reabrir este tópico' : 'Concluir tópico'}</button>
      {pronto && prox && <button type="button" className="botao cheio" onClick={() => ir(`topico/${prox.t.id}`)}>Próximo: {prox.t.nome}</button>}</div>
    {fim && <Folha titulo="Mais uma estrela no céu" aoFechar={() => setF(false)}><div className="festa">{!e.config.esconderLuma && <Luma humor="festa" roupa={tema.roupa} tamanho={150} nome={e.config.nomeLuma} />}<Constelacao m={m} tamanho={130} nova /><p>Você concluiu <b>{t.nome}</b>.</p>
      {prox && <button type="button" className="botao cheio" onClick={() => { setF(false); ir(`topico/${prox.t.id}`) }}>Próximo: {prox.t.nome}</button>}<button type="button" className="botao-2 cheio" onClick={() => setF(false)}>Ficar por aqui</button></div></Folha>}
  </article>
}
