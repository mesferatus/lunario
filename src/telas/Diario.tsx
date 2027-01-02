import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BotaoFoto, Foto } from '../pecas/Fotos'
import { Microfone, somar } from '../pecas/Microfone'
import { Protegido } from '../pecas/Tranca'
import { avisar, Poucos, Secao, Titulo, Vazio } from '../pecas/Ui'
import { achaPaginas, trechoDe } from '../lib/diario'
import { DIAS, diaSemana, extenso, hoje, mais, relativa } from '../lib/datas'
import { estado, mudar, useEstado } from '../lib/estado'
import { trocar } from '../lib/rota'

const LUAS = ['', '🌑', '🌘', '🌗', '🌔', '🌕'], PERGUNTAS = ['O que foi bom hoje, mesmo que pequeno?', 'O que pesou e já pode ficar para trás?', 'Por quem ou pelo que você agradece?', 'O que você quer lembrar deste dia?', 'O que o seu corpo pediu hoje?', 'Que conversa ficou na sua cabeça?', 'O que você faria igual amanhã?']
const gravar = (d: string, f: (p: { texto: string; fotos: string[] }) => void) => mudar(e => { const p = (e.paginas[d] ??= { texto: '', fotos: [] }); f(p); if (!p.texto.trim() && !p.fotos.length) delete e.paginas[d] })
function Pagina({ d }: { d: string }) {
  const e = useEstado(), p = e.paginas[d], [t, setT] = useState(p?.texto ?? ''), ref = useRef(t), espera = useRef<ReturnType<typeof setTimeout>>()
  // guarda enquanto escreve, e também ao sair da página
  const salva = () => { clearTimeout(espera.current); if ((estado().paginas[d]?.texto ?? '') !== ref.current) gravar(d, x => { x.texto = ref.current }) }, sair = useRef(salva); sair.current = salva
  useEffect(() => { const f = () => { if (document.hidden) sair.current() }; addEventListener('visibilitychange', f); return () => { removeEventListener('visibilitychange', f); sair.current() } }, [])
  const muda = (x: string) => { setT(x); ref.current = x; clearTimeout(espera.current); espera.current = setTimeout(() => sair.current(), 700) }, dia = e.diario[d]
  const tira = (id: string) => { const antes = e.paginas[d]?.fotos ?? []; gravar(d, x => { x.fotos = x.fotos.filter(f => f !== id) }); avisar('Foto tirada da página.', () => gravar(d, x => { x.fotos = antes })) }
  return <section className="cartaz pagina"><textarea aria-label={`Página de ${extenso(d)}`} value={t} onChange={x => muda(x.target.value)} onBlur={salva} placeholder={PERGUNTAS[+d.slice(8) % PERGUNTAS.length]} rows={8} />
    {(p?.fotos.length ?? 0) > 0 && <div className="pagina-fotos">{p!.fotos.map((f, i) => <Foto key={f} id={f} nome={`Foto ${i + 1} de ${extenso(d)}`} aoTirar={() => tira(f)} />)}</div>}
    <div className="pagina-pe"><Microfone longo aoTexto={x => muda(somar(ref.current, x))} dica="Hoje foi um dia…" /><BotaoFoto nome="Foto" aoGuardar={id => gravar(d, x => { x.fotos.push(id) })} />{dia && <small>{[dia.sono && `sono ${LUAS[dia.sono]}`, dia.humor && `humor ${LUAS[dia.humor]}`].filter(Boolean).join('  ')}</small>}</div></section>
}
function Conteudo({ dia }: { dia?: string }) {
  const e = useEstado(), h = hoje(), d = dia && /^\d{4}-\d{2}-\d{2}$/.test(dia) && dia <= h ? dia : h, [q, setQ] = useState(''), vai = (x: string) => { if (x && x <= h) trocar(x === h ? 'diario' : `diario/${x}`) }
  const xs = achaPaginas(e.paginas, q).filter(x => q || x !== d), umAno = Object.keys(e.paginas).filter(x => x !== d && x.slice(5) === d.slice(5)).sort().at(-1)
  return <><div className="mes-topo diario-dia"><button type="button" className="icone" aria-label="Dia anterior" onClick={() => vai(mais(d, -1))}><ChevronLeft size={22} /></button><label><b>{d === h ? 'Hoje' : extenso(d)}</b><small>{DIAS[diaSemana(d)]}{d === h && `, ${extenso(d)}`}{d.slice(0, 4) !== h.slice(0, 4) && ` de ${d.slice(0, 4)}`}</small><input type="date" aria-label="Ir para o dia" max={h} value={d} onChange={x => vai(x.target.value)} /></label><button type="button" className="icone" aria-label="Próximo dia" disabled={d === h} onClick={() => vai(mais(d, 1))}><ChevronRight size={22} /></button></div>
    <Pagina key={d} d={d} />
    {umAno && <Secao titulo={`Neste dia, em ${umAno.slice(0, 4)}`}><button type="button" className="item-texto" onClick={() => vai(umAno)}>{trechoDe(e.paginas[umAno].texto) || 'Só foto'}</button></Secao>}
    <Secao titulo="Páginas" acao={<small>{Object.keys(e.paginas).length || ''}</small>}><label className="diario-busca"><Search size={18} aria-hidden="true" /><input type="text" inputMode="search" value={q} onChange={x => setQ(x.target.value)} aria-label="Buscar no diário" placeholder="Palavra, 12/03 ou março" /></label>
      {xs.length ? <Poucos key={q} nome="páginas" classe="itens" n={6} itens={xs.map(x => <li key={x}><button type="button" className="item-texto" onClick={() => { vai(x); scrollTo({ top: 0 }) }}>{trechoDe(e.paginas[x].texto, q) || 'Só foto'}<small>{relativa(x)}{e.paginas[x].fotos.length > 0 && ` · ${e.paginas[x].fotos.length} ${e.paginas[x].fotos.length === 1 ? 'foto' : 'fotos'}`}</small></button></li>)} /> : <Vazio>{q ? 'Nenhuma página com isso.' : 'As páginas que você escrever ficam guardadas aqui, só no seu aparelho.'}</Vazio>}</Secao></>
}
export function Diario({ dia }: { dia?: string }) { return <><Titulo sub="Uma página por dia, só sua">Diário</Titulo><Protegido parte="corpo"><Conteudo dia={dia} /></Protegido></> }
