import { Visita } from './pecas/Visita'
import { Component, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from 'react'
import { avisar, Avisos, Folha, MenuContexto } from './pecas/Ui'
import { GavetaMais, Menu, NA_BARRA, telasNaOrdem, Topo, useTelas } from './pecas/Casca'
import { Criando, Leque, type Criacao } from './pecas/Criar'
import { Chegou } from './pecas/Chegou'
import { Puxar } from './pecas/Puxar'
import { diaAberto } from './lib/calendario'
import { useDaqui } from './lib/aparelho'
import { Ar } from './pecas/Ceu'
import { FaixaFoco, TelaFoco } from './pecas/Foco'
import { FaixaVersao } from './pecas/Atualizacao'
import { Luma } from './pecas/Luma'
import { agendar } from './lib/avisos'
import { copiaDoDia, copiaNaPasta, exportar } from './lib/backup'
import { hoje } from './lib/datas'
import { assinar, desfazer, estado, mudar, refazer, useEstado } from './lib/estado'
import { aoEntrar, atualizarWidget, nativo, vibrar, type Entrada } from './lib/nativo'
import { diasDoWidget } from './lib/widget'
import { ir, useRota, voltarNoAparelho } from './lib/rota'
import { adiantar, tarde } from './lib/tarde'
import { vestirIcone } from './lib/icone'
import { useTema, vestir } from './lib/tema'
import { manterJunto } from './lib/par'
import { abriuBem, atualizarSozinho, pc } from './lib/versao'
import { Hoje } from './telas/Hoje'
import { FaixaDescanso } from './pecas/Descanso'
import { FaixaCardio } from './pecas/FaixaCardio'
import { FaixaVoz } from './pecas/Voz'
import { atualizarAgenda } from './lib/fonteAgenda'
import { esconder } from './lib/nativo'
import { Tranca, useTrancado } from './pecas/Tranca'
import { useTrava } from './lib/trava'
import { BoasVindas } from './telas/BoasVindas'

// só o Início vem junto com o app; as outras telas chegam logo depois, enquanto a pessoa olha a primeira
const Semana = tarde(() => import('./telas/Semana').then(m => m.Semana))
const Ita = tarde(() => import('./telas/Ita').then(m => m.Ita))
const Estudos = tarde(() => import('./telas/Estudos').then(m => m.Estudos))
const Treino = tarde(() => import('./telas/Treino').then(m => m.Treino))
const Topico = tarde(() => import('./telas/Topico').then(m => m.Topico))
const TelaResumo = tarde(() => import('./telas/Resumo').then(m => m.TelaResumo))
const Caderno = tarde(() => import('./telas/Caderno').then(m => m.Caderno))
const Pratica = tarde(() => import('./telas/Pratica').then(m => m.Pratica))
const Prova = tarde(() => import('./telas/Prova').then(m => m.Prova))
const Apostila = tarde(() => import('./telas/Apostila').then(m => m.Apostila))
const Faculdade = tarde(() => import('./telas/Faculdade').then(m => m.Faculdade))
const Cuidados = tarde(() => import('./telas/Cuidados').then(m => m.Cuidados))
const Espirito = tarde(() => import('./telas/Espirito').then(m => m.Espirito))
const Metas = tarde(() => import('./telas/Metas').then(m => m.Metas))
const Diario = tarde(() => import('./telas/Diario').then(m => m.Diario))
const Gastos = tarde(() => import('./telas/Gastos').then(m => m.Gastos))
const Relatorio = tarde(() => import('./telas/Relatorio').then(m => m.Relatorio))
const Listas = tarde(() => import('./telas/Listas').then(m => m.Listas))
const MeuCeu = tarde(() => import('./telas/MeuCeu').then(m => m.MeuCeu))
const Ajustes = tarde(() => import('./telas/Ajustes').then(m => m.Ajustes))
const Ciclo = tarde(() => import('./telas/Ciclo').then(m => m.Ciclo))
const Busca = tarde(() => import('./telas/Busca').then(m => m.Busca))

/** o + e a tecla N criam o que faz sentido na tela aberta */
const criarAqui = (tela: string): Criacao => tela === 'faculdade' ? { o: 'prazo' } : tela === 'metas' ? { o: 'data' } : tela === 'semana' ? { o: 'pendencia', data: diaAberto.v } : { o: 'pendencia' }
const ATALHOS: [string, string][] = [['Ctrl K', 'Buscar e comandos'], ['N', 'Criar, conforme a tela aberta'], ['Alt 1 a 0', 'Ir direto para uma tela'], ['[ e ]', 'Tela anterior e próxima'], ['Ctrl Z e Ctrl Y', 'Desfazer e refazer'], ['Ctrl B', 'Recolher ou abrir o menu'], ['Botão direito', 'Ações da pendência'], ['Esc', 'Fechar a janela'], ['?', 'Esta lista']]
const parteDe = (tela: string) => ['topico', 'prova', 'pratica', 'resumo', 'caderno', 'apostila', 'ita'].includes(tela) || tela === 'faculdade' ? 'estudos' : tela === 'relatorio' ? 'semana' : tela
class Segura extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() { return { erro: true } }
  render() { return this.state.erro ? <div className="vazio"><Luma humor="sono" /><p>Esta tela tropeçou, mas os seus dados estão guardados.</p><button type="button" className="botao" onClick={() => { this.setState({ erro: false }); ir('hoje') }}>Voltar para Hoje</button><button type="button" className="botao-2" onClick={() => void exportar()}>Exportar um backup</button></div> : this.props.children }
}

export function App() {
  const e = useEstado(), { tela, resto } = useRota(), t = useTema(), [mais, setMais] = useState(false), [busca, setBusca] = useState(false), [leque, setLeque] = useState(false), [criacao, setCriacao] = useState<Criacao | null>(null), dedo = useRef<{ x: number; y: number; t: number } | null>(null), pouco = e.config.pouco, pronto = !!e.boasVindas, [teclas, setTeclas] = useState(false), telas = useTelas(), { larguraMenu = 248 } = useDaqui(), telaAgora = useRef(tela); telaAgora.current = tela
  useEffect(() => { vestir(t) }, [t])
  // a troca rápida entre temas não fica redesenhando o ícone
  useEffect(() => { const x = setTimeout(() => void vestirIcone(t).catch(() => { /* fica o ícone de antes */ }), 1500); return () => clearTimeout(x) }, [t])
  useEffect(() => { document.documentElement.classList.toggle('pouco', pouco) }, [pouco])
  const lugar = tela === 'topico' ? `topico/${resto[0]}` : tela === 'prova' || tela === 'apostila' || tela === 'resumo' || tela === 'pratica' || tela === 'listas' ? [tela, ...resto].join('/') : tela
  useEffect(() => { setMais(false); scrollTo(0, 0) }, [lugar])
  useEffect(() => {
    const f = (x: KeyboardEvent) => {
      const alvo = x.target as HTMLElement, k = x.key.toLowerCase(), ctrl = x.ctrlKey || x.metaKey, janela = !!document.querySelector('dialog[open], .flutua')
      if (!estado().boasVindas) return
      if (ctrl && k === 'k') { x.preventDefault(); if (!janela) setBusca(true); return }
      if (janela || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName) || alvo.isContentEditable) return
      const ts = telasNaOrdem(), vai = (t: string) => { x.preventDefault(); ir(t) }
      if (ctrl && (k === 'z' || k === 'y')) { x.preventDefault(); const volta = k === 'y' || x.shiftKey; avisar((volta ? refazer() : desfazer()) ? volta ? 'Refeito.' : 'Desfeito.' : volta ? 'Nada para refazer.' : 'Nada para desfazer.') }
      else if (ctrl && k === 'b') { x.preventDefault(); mudar(y => { y.config.menuCurto = !y.config.menuCurto }) }
      else if (x.altKey && !ctrl && /^\d$/.test(x.key)) { const t = ts[(+x.key + 9) % 10]; if (t) vai(t) }
      else if (ctrl || x.altKey) return
      else if (x.key === '[' || x.key === ']') vai(ts[(ts.indexOf(parteDe(telaAgora.current)) + (x.key === ']' ? 1 : -1) + ts.length) % ts.length])
      else if (x.key === '?') setTeclas(true)
      else if (k === 'n') { x.preventDefault(); setCriacao(criarAqui(telaAgora.current)) }
    }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [])
  useEffect(() => { const f = () => setTeclas(true); addEventListener('lunario:atalhos', f); return () => removeEventListener('lunario:atalhos', f) }, [])
  useEffect(() => pronto ? manterJunto() : undefined, [pronto])
  useEffect(() => { pc?.aoIr?.(ir) }, [])
  useEffect(() => adiantar(), [])
  useEffect(() => { void abriuBem(); return atualizarSozinho() }, [])
  useEffect(() => {
    if (!pronto) return
    const copia = () => { void copiaDoDia(); void copiaNaPasta().catch(() => { /* tenta na próxima vez que abrir */ }) }; copia()
    let t: ReturnType<typeof setTimeout>
    const sincroniza = () => { clearTimeout(t); t = setTimeout(() => {
      const x = estado()
      void agendar(x).catch(() => { /* tenta de novo na próxima mudança */ })
      atualizarWidget(() => diasDoWidget(x, hoje()))
    }, 900) }
    sincroniza()
    const solta = assinar(sincroniza), volta = () => { if (!document.hidden) { sincroniza(); copia() } }
    addEventListener('visibilitychange', volta)
    return () => { solta(); clearTimeout(t); removeEventListener('visibilitychange', volta) }
  }, [pronto])
  useEffect(() => {
    if (!nativo) return
    const fim: (() => void)[] = []; let vivo = true
    void (async () => {
      const [{ App: A }, { LocalNotifications: L }] = await Promise.all([import('@capacitor/app'), import('@capacitor/local-notifications')])
      const hs = [await A.addListener('backButton', () => voltarNoAparelho(() => void A.minimizeApp())), await L.addListener('localNotificationActionPerformed', x => { const r = (x.notification.extra as { ir?: string } | undefined)?.ir; if (r) ir(r) })]
      for (const h of hs) { if (vivo) fim.push(() => void h.remove()); else void h.remove() }
    })()
    return () => { vivo = false; fim.forEach(f => f()) }
  }, [])
  const [chegou, setChegou] = useState<Entrada | null>(null)
  useEffect(() => pronto ? aoEntrar(x => { if (x.ir) ir(x.ir); else setChegou(x) }) : undefined, [pronto])
  const fechado = useTrancado('app'), { f: senha } = useTrava(), privado = !!senha && (senha.escopo === 'app' || tela === 'ciclo' || tela === 'diario' || tela === 'relatorio' || tela === 'treino' && resto[0] === 'corpo')
  useEffect(() => { esconder(privado) }, [privado])
  useEffect(() => { const f = () => { if (!document.hidden) void atualizarAgenda().catch(() => { /* sem internet: fica a última lista */ }) }; f(); const t = setInterval(f, 30 * 60_000); addEventListener('visibilitychange', f); return () => { clearInterval(t); removeEventListener('visibilitychange', f) } }, [])
  const parte = parteDe(tela), ordem = telas.indexOf(parte), antes = useRef(ordem), lado = ordem >= antes.current ? 'frente' : 'tras'
  useEffect(() => { antes.current = ordem }, [ordem])
  if (!pronto) return <BoasVindas />
  if (fechado) return <Tranca inteira />
  const conteudo = { semana: <Semana vista={resto[0]} criar={setCriacao} />, ita: <Ita aba={resto[0]} />, estudos: <Estudos />, topico: <Topico id={resto[0]} aba={resto[1]} />, prova: <Prova id={resto[0]} n={resto[1]} />, caderno: <Caderno aba={resto[0]} />, resumo: <TelaResumo id={resto[0]} />, pratica: <Pratica key={resto[0]} id={resto[0]} />, apostila: <Apostila id={resto[0]} cap={resto[1]} />, treino: <Treino aba={resto[0]} />, faculdade: <Faculdade />, cuidados: <Cuidados aba={resto[0]} />, ciclo: <Ciclo />, espirito: <Espirito aba={resto[0]} />, metas: <Metas aba={resto[0]} />, listas: <Listas id={resto[0]} />, diario: <Diario dia={resto[0]} />, gastos: <Gastos mes={resto[0]} />, relatorio: <Relatorio mes={resto[0]} />, ceu: <MeuCeu />, ajustes: <Ajustes aba={resto[0]} /> }[tela] ?? <Hoje criar={setCriacao} />
  // no celular, deslizar para os lados troca entre as telas da barra
  const pousa = (x: TouchEvent) => { const p = x.touches[0]; dedo.current = x.touches.length === 1 && !(x.target as HTMLElement).closest('input, select, textarea, dialog, iframe, .abas, .desliza, .tabela, .codigo, .conta, .sem-deslize, [contenteditable]') && p.clientX > 24 && p.clientX < innerWidth - 24 ? { x: p.clientX, y: p.clientY, t: Date.now() } : null }
  const solta = (x: TouchEvent) => { const a = dedo.current, i = telas.indexOf(tela); dedo.current = null; if (!a || i < 0 || i >= NA_BARRA) return; const p = x.changedTouches[0], dx = p.clientX - a.x, dy = p.clientY - a.y, j = i + (dx < 0 ? 1 : -1), v = j < NA_BARRA ? telas[j] : undefined; if (v && Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * .6 && Date.now() - a.t < 600) { vibrar(8); ir(v) } }
  return <div className={`app${e.config.menuCurto ? ' curto' : ''}`} style={{ '--menu': `${larguraMenu}px` } as CSSProperties}>{e.config.ar === 'tudo' && <Ar tipo={t.ar} fundo />}
    <a className="pular" href="#conteudo" onClick={x => { x.preventDefault(); document.getElementById('conteudo')?.focus() }}>Pular para o conteúdo</a>
    <Topo mais={mais} aoMais={() => setMais(true)} />
    <main id="conteudo" tabIndex={-1} className={`tela tela-${tela}`} onTouchStart={pousa} onTouchEnd={solta}><div key={tela} className="passa" data-lado={lado}><Segura><Suspense fallback={<p className="so-leitor">Abrindo…</p>}>{conteudo}</Suspense></Segura></div></main>
    <div className="pe"><Avisos /><FaixaVersao /><FaixaDescanso /><FaixaCardio aqui={tela === 'treino' && resto[0] === 'cardio'} /><FaixaFoco /><FaixaVoz /></div>
    <Menu parte={parte} tela={tela} curto={!!e.config.menuCurto} aoEncurtar={() => mudar(x => { x.config.menuCurto = !x.config.menuCurto })} aoBuscar={() => setBusca(true)} aoCriar={x => x ? setLeque(true) : setCriacao(criarAqui(tela))} />
    {mais && <GavetaMais fechar={() => setMais(false)} buscar={() => setBusca(true)} />}
    {leque && <Leque fechar={() => setLeque(false)} criar={setCriacao} />}
    {criacao && <Criando c={criacao} fechar={() => setCriacao(null)} />}
    {busca && <Suspense fallback={null}><Busca aoFechar={() => setBusca(false)} criar={setCriacao} /></Suspense>}
    {teclas && <Folha titulo="Atalhos do teclado" aoFechar={() => setTeclas(false)}><dl className="teclas">{ATALHOS.map(([k, n]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{n}</dd></div>)}</dl></Folha>}
    {chegou && <Chegou x={chegou} fechar={() => setChegou(null)} />}
    <Visita /><TelaFoco /><MenuContexto /><Puxar />
  </div>
}
