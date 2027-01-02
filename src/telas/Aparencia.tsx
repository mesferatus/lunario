import { Check, ChevronDown, Shuffle } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Paisagem } from '../pecas/Ceu'
import { Luma } from '../pecas/Luma'
import { iconeUrl, porNaTelaInicial } from '../lib/icone'
import { epocaDe, roupaHoje } from '../lib/epoca'
import { hoje } from '../lib/datas'
import { iconeNativo } from '../lib/nativo'
import { seloDe } from '../dados/selos'
import { lumaFaz, truqueDoTema } from '../pecas/LumaViva'
import { TRUQUES } from '../pecas/magia'
import { RodaMagica, Simbolo } from '../pecas/Selo'
import { avisar, Abas, Campo, Chave, Entenda, Folha, Secao, SecaoQueAbre } from '../pecas/Ui'
import { ARES, CENAS, DA_LUA, FONTES, MEU, montar, MOTIVOS, PASTAS, ROUPAS, TEMAS, temaDe, type Fonte, type MeuTema, type Tema } from '../dados/temas'
import { mudar, useEstado } from '../lib/estado'
import { fase } from '../lib/lua'
import { TELAS, useTelas } from '../pecas/Casca'
import { mudarDaqui } from '../lib/aparelho'
import { useTema, variaveis } from '../lib/tema'
import { LETRAS } from './Topico'

function Quadro({ t, on, aoEscolher }: { t: Tema; on: boolean; aoEscolher: () => void }) {
  return <button type="button" className="tema" aria-pressed={on} onClick={aoEscolher} style={variaveis(t) as CSSProperties}><span className="tema-cena"><Paisagem cena={t.cena} escuro={t.escuro} /><RodaMagica id={t.id} /><Luma roupa={t.roupa} tamanho={62} /></span><b style={{ fontFamily: FONTES[t.fonte].familia, fontSize: `${FONTES[t.fonte].escala * 1.15}rem` }}>{t.nome}{on ? <Check size={17} /> : <Simbolo id={t.id} t={20} />}</b><small>{t.frase}</small></button>
}
/** Uma pasta de temas. Os quadros só são desenhados quando ela abre. */
function PastaDeTemas({ nome, temas, atual, aoEscolher }: { nome: string; temas: Tema[]; atual: string; aoEscolher: (id: string) => void }) {
  const [on, setOn] = useState(() => temas.some(t => t.id === atual))
  if (!temas.length) return null
  return <div className="pasta"><button type="button" className="pasta-topo" aria-expanded={on} onClick={() => setOn(v => !v)}><span>{nome}<small>{temas.length} {temas.length === 1 ? 'tema' : 'temas'}</small></span><span className="pasta-cores" aria-hidden="true">{temas.slice(0, 5).map(t => <i key={t.id} style={{ background: `linear-gradient(135deg, ${t.cor.fundo} 50%, ${t.cor.acento} 50%)` }} />)}</span><ChevronDown size={20} /></button>
    {on && <div className="temas">{temas.map(t => <Quadro key={t.id} t={t} on={t.id === atual} aoEscolher={() => aoEscolher(t.id)} />)}</div>}</div>
}

const sorteia = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)]
function Oficina({ aoFechar, aoUsar }: { aoFechar: () => void; aoUsar: () => void }) {
  const m: MeuTema = { ...MEU, ...useEstado().config.meuTema }, t = montar(m)
  const muda = (p: Partial<MeuTema>) => mudar(x => { x.config.meuTema = { ...m, ...p } })
  const Lista = <K extends 'cena' | 'motivo' | 'ar' | 'roupa'>({ k, nome, itens }: { k: K; nome: string; itens: [MeuTema[K], string][] }) => <Campo nome={nome}><select value={m[k]} onChange={x => muda({ [k]: x.target.value } as Partial<MeuTema>)}>{itens.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></Campo>
  const surpresa = () => { const a = sorteia(TEMAS.filter(x => x.pasta !== 'acesso')), b = sorteia(TEMAS.filter(x => x.escuro === a.escuro)); muda({ fundo: a.cor.fundo, tinta: a.cor.tinta, acento: b.cor.acento, segundo: b.cor.acento2, fonte: sorteia(Object.keys(FONTES)) as Fonte, cena: sorteia(CENAS)[0], motivo: sorteia(MOTIVOS)[0], ar: sorteia(ARES)[0], roupa: sorteia(ROUPAS)[0] }) }
  return <Folha titulo="Meu tema" aoFechar={aoFechar} larga>
    <div className="oficina" style={variaveis(t) as CSSProperties}><Paisagem cena={t.cena} escuro={t.escuro} /><Luma roupa={t.roupa} tamanho={104} /><p style={{ fontFamily: 'var(--magico)', fontSize: 'calc(1.5rem * var(--escala-m))' }}>Boa noite, lua</p></div>
    <div className="cores">{([['fundo', 'Fundo'], ['tinta', 'Texto'], ['acento', 'Destaque'], ['segundo', 'Detalhe']] as const).map(([k, n]) => <label key={k}><input type="color" value={m[k]} onChange={x => muda({ [k]: x.target.value })} />{n}</label>)}</div>
    <p className="nota-p">Se alguma cor ficar difícil de ler, o app ajusta o tom sozinho.</p>
    <div className="dois"><Campo nome="Letra dos títulos"><select value={m.fonte} onChange={x => muda({ fonte: x.target.value as Fonte })}>{Object.entries(FONTES).map(([k, f]) => <option key={k} value={k}>{f.nome}</option>)}</select></Campo>{Lista({ k: 'cena', nome: 'Paisagem', itens: CENAS })}{Lista({ k: 'motivo', nome: 'Desenho de fundo', itens: MOTIVOS })}{Lista({ k: 'ar', nome: 'No ar', itens: ARES })}{Lista({ k: 'roupa', nome: 'Roupa da Luma', itens: ROUPAS })}</div>
    <div className="linha-botoes"><button type="button" className="botao-2" onClick={surpresa}><Shuffle size={18} />Me surpreenda</button><button type="button" className="botao" onClick={aoUsar}>Usar este tema</button></div></Folha>
}

const MODOS: [string, string][] = [['fixo', 'Sempre o mesmo'], ['sistema', 'Com o aparelho'], ['horario', 'Pelo horário'], ['lua', 'Pela lua']]
const DIZ: Record<string, string> = { fixo: 'Um tema só, até você trocar.', sistema: 'Um tema para o modo claro do aparelho e outro para o escuro.', horario: 'O claro das 6h às 18h, o escuro no resto.', lua: 'O tema muda sozinho a cada fase da lua de verdade.' }

const NOME_DO_TRUQUE: Record<string, string> = { eclipse: 'Eclipse', voo: 'Voo de cometa', some: 'Sumiço', flutua: 'Flutuar' }
/** o tema em uso visto de perto: a roda, o símbolo, o que ele quer dizer e o truque da Luma */
function FichaDoTema({ t }: { t: Tema }) {
  const x = seloDe(t.id), g = truqueDoTema(t.id), semLuma = useEstado().config.esconderLuma
  const icone = async () => { const r = await porNaTelaInicial(t).catch(() => undefined); avisar(r?.tem ? 'O ícone da tela inicial já está com as cores deste tema.' : r?.ok ? 'Confirme na janela do Android para colocar na tela inicial.' : 'Este aparelho não deixou criar o ícone.') }
  return <section className="cartaz ficha-tema"><RodaMagica id={t.id} centro /><div><small>Tema em uso</small><h2>{t.nome}</h2><p>{x?.sentido ?? t.frase}</p></div>
    <div className="ficha-pe">{x && !semLuma && <button type="button" className="botao-2" onClick={() => lumaFaz('tema')}>Truque: {TRUQUES.find(y => y[0] === g)?.[1] ?? NOME_DO_TRUQUE[g]}</button>}<span className="ficha-icone"><img src={iconeUrl(t)} alt="" width={44} height={44} />{iconeNativo ? <button type="button" className="texto-botao" onClick={() => void icone()}>Usar este ícone na tela inicial</button> : <small>O ícone acompanha o tema</small>}</span></div></section>
}

export function Aparencia() {
  const c = useEstado().config, atual = useTema(), [parte, setParte] = useState<'escuro' | 'claro'>(atual.escuro ? 'escuro' : 'claro'), [oficina, setO] = useState(false)
  const conf = (f: (x: typeof c) => void) => mudar(x => { f(x.config) }), fixo = c.temaModo === 'fixo', meu = temaDe('meu', c.meuTema), telas = useTelas()
  const chave = fixo ? 'tema' : parte === 'escuro' ? 'temaEscuro' : 'temaClaro', escolhido = c[chave], cabe = (t: Tema) => fixo || t.escuro === (parte === 'escuro')
  const escolher = (id: string) => conf(x => { x[chave] = id })
  return <><FichaDoTema t={atual} /><Secao titulo="Tema"><Abas nome="Como o tema muda" atual={c.temaModo} aoMudar={k => conf(x => { x.temaModo = k as typeof c.temaModo; if (k === 'fixo') x.tema = atual.id })} itens={MODOS} /><p className="nota-p">{DIZ[c.temaModo]}</p>
    {c.temaModo === 'lua' ? <ol className="fases">{DA_LUA.map((id, i) => { const t = temaDe(id), on = Math.round(fase(new Date()).giro * 8) % 8 === i; return <li key={id} aria-current={on || undefined} style={variaveis(t) as CSSProperties}><Luma cheia={1 - Math.abs(i - 4) / 4} roupa={t.roupa} tamanho={50} /><span>{t.nome}<small>{['nova', 'crescente', 'quarto crescente', 'crescente gibosa', 'cheia', 'minguante gibosa', 'quarto minguante', 'minguante'][i]}{on && ', agora'}</small></span></li> })}</ol>
      : <>{!fixo && <Abas nome="Qual deles escolher" atual={parte} aoMudar={k => setParte(k as typeof parte)} itens={[['escuro', `Escuro: ${temaDe(c.temaEscuro, c.meuTema).nome}`], ['claro', `Claro: ${temaDe(c.temaClaro, c.meuTema).nome}`]]} />}
        <div className="pastas" key={chave}>{PASTAS.map(([k, n]) => <PastaDeTemas key={k} nome={n} temas={TEMAS.filter(t => t.pasta === k && cabe(t))} atual={escolhido} aoEscolher={escolher} />)}
          <div className="pasta meu"><h3>Feito por você</h3><div className="temas"><Quadro t={meu} on={escolhido === 'meu'} aoEscolher={() => { escolher('meu'); setO(true) }} /></div><button type="button" className="botao-2" onClick={() => setO(true)}>Montar as cores e a roupa</button></div></div></>}
    </Secao><SecaoQueAbre titulo="Letras" guarda="aj-letras" resumo="Títulos e anotações"><Chave nome="Títulos com a letra do tema" sub="Cada tema tem uma letra própria. Desligado, todos usam a mesma" on={!!c.letraTema} aoMudar={v => conf(x => { x.letraTema = v })} />
    <Campo nome="Letra das anotações"><select value={c.letra} onChange={x => conf(y => { y.letra = +x.target.value })}>{LETRAS.map((n, i) => <option key={n} value={n}>{['Pequena', 'Normal', 'Grande', 'Bem grande'][i]}</option>)}</select></Campo></SecaoQueAbre>
    <SecaoQueAbre titulo="Barra de baixo" guarda="aj-barra" resumo={telas.slice(0, 4).map(k => TELAS[k].n).join(', ')}><p className="nota-p">As quatro telas que ficam à mão. As outras vão para o botão com a sua inicial.</p><div className="dois">{telas.slice(0, 4).map((k, i) => <Campo key={i} nome={`${i + 1}ª tela`}><select value={k} onChange={x => { const b = telas.slice(0, 4), j = b.indexOf(x.target.value); if (j >= 0) b[j] = k; b[i] = x.target.value; mudarDaqui({ barra: b }) }}>{Object.entries(TELAS).map(([v, t]) => <option key={v} value={v}>{t.n}</option>)}</select></Campo>)}</div></SecaoQueAbre>
    <SecaoQueAbre titulo="Movimento" guarda="aj-movimento" resumo="Vaga-lumes, pétalas e animações"><Campo nome="Vaga-lumes, pétalas e estrelas no ar"><select value={c.ar} onChange={x => conf(y => { y.ar = x.target.value as typeof c.ar })}><option value="ceu">Só no céu do Início</option><option value="tudo">Em todas as telas</option><option value="nada">Desligado</option></select></Campo>
      <Chave nome="Reduzir movimento" sub="O app também respeita a opção do aparelho" on={c.pouco} aoMudar={v => conf(x => { x.pouco = v })} /></SecaoQueAbre>
    {oficina && <Oficina aoFechar={() => setO(false)} aoUsar={() => { escolher('meu'); setO(false) }} />}</>
}
export function DaLuma() {
  const c = useEstado().config, atual = useTema(), [guarda, setG] = useState(false), conf = (f: (x: typeof c) => void) => mudar(x => { f(x.config) })
  return <Secao titulo={c.nomeLuma}><Entenda titulo="Como brincar com ela">Toque nela para conversar, arraste para onde quiser que ela volta voando, segure para dar carinho e dê dois toques para dançar.</Entenda>
      <Campo nome="Nome"><input defaultValue={c.nomeLuma} maxLength={20} onBlur={x => conf(y => { y.nomeLuma = x.target.value.trim() || 'Luma' })} /></Campo>
      <button type="button" className="pasta-topo" aria-expanded={guarda} onClick={() => setG(v => !v)}><span>Guarda-roupa<small>{c.roupa === 'tema' ? 'Veste a roupa de cada tema' : c.roupa === 'epoca' ? `Pela época: ${epocaDe(hoje()).nome}` : ROUPAS.find(r => r[0] === c.roupa)?.[1]}</small></span><Luma roupa={roupaHoje(c, atual.roupa, hoje())} tamanho={54} nome={c.nomeLuma} /><ChevronDown size={20} /></button>
      {guarda && <div className="armario">{[['tema', 'A do tema'] as const, ['epoca', 'Da época'] as const, ...ROUPAS].map(([k, n]) => <button type="button" key={k} aria-pressed={c.roupa === k} onClick={() => conf(x => { x.roupa = k })}><Luma roupa={k === 'tema' ? atual.roupa : k === 'epoca' ? epocaDe(hoje()).roupa : k} tamanho={64} />{n}</button>)}</div>}
      {c.roupa === 'tema' && <Chave nome="Roupinha nas datas festivas" sub="Carnaval, Páscoa, festa junina, Dia das Bruxas, Natal e virada do ano" on={!c.semDatas} aoMudar={v => conf(x => { x.semDatas = !v })} />}
      <Chave nome="Esconder a mascote" on={c.esconderLuma} aoMudar={v => conf(x => { x.esconderLuma = v })} /></Secao>
}
