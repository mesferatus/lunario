import { Component, useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { Avisos } from './pecas/Ui'
import { GavetaMais, Menu, NAV, Topo } from './pecas/Casca'
import { Criando, Leque, type Criacao } from './pecas/Criar'
import { Ar } from './pecas/Ceu'
import { FaixaFoco } from './pecas/Foco'
import { FaixaVersao } from './pecas/Atualizacao'
import { Luma } from './pecas/Luma'
import { agendar } from './lib/avisos'
import { copiaDoDia, copiaNaPasta, exportar } from './lib/backup'
import { hoje } from './lib/datas'
import { assinar, estado, mudar, useEstado } from './lib/estado'
import { atualizarWidget, nativo } from './lib/nativo'
import { diasDoWidget } from './lib/widget'
import { ir, useRota } from './lib/rota'
import { useTema, vestir } from './lib/tema'
import { manterJunto } from './lib/par'
import { abriuBem, atualizarSozinho, pc } from './lib/versao'
import { Hoje } from './telas/Hoje'
import { Semana } from './telas/Semana'
import { Ita } from './telas/Ita'
import { Estudos } from './telas/Estudos'
import { FaixaDescanso, Treino } from './telas/Treino'
import { Topico } from './telas/Topico'
import { Faculdade } from './telas/Faculdade'
import { Cuidados } from './telas/Cuidados'
import { Espirito } from './telas/Espirito'
import { Metas } from './telas/Metas'
import { MeuCeu } from './telas/MeuCeu'
import { Ajustes } from './telas/Ajustes'
import { Ciclo } from './telas/Ciclo'
import { atualizarAgenda } from './lib/fonteAgenda'
import { esconder } from './lib/nativo'
import { Tranca, useTrancado } from './pecas/Tranca'
import { useTrava } from './lib/trava'
import { BoasVindas } from './telas/BoasVindas'
import { Busca } from './telas/Busca'

const ABAS = NAV.map(n => n[0])
class Segura extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() { return { erro: true } }
  render() { return this.state.erro ? <div className="vazio"><Luma humor="sono" /><p>Esta tela tropeçou, mas os seus dados estão guardados.</p><button type="button" className="botao" onClick={() => { this.setState({ erro: false }); ir('hoje') }}>Voltar para Hoje</button><button type="button" className="botao-2" onClick={() => void exportar()}>Exportar um backup</button></div> : this.props.children }
}

export function App() {
  const e = useEstado(), { tela, resto } = useRota(), t = useTema(), [mais, setMais] = useState(false), [busca, setBusca] = useState(false), [leque, setLeque] = useState(false), [criacao, setCriacao] = useState<Criacao | null>(null), dedo = useRef<{ x: number; y: number; t: number } | null>(null), pouco = e.config.pouco, pronto = !!e.boasVindas
  useEffect(() => { vestir(t) }, [t])
  useEffect(() => { document.documentElement.classList.toggle('pouco', pouco) }, [pouco])
  const lugar = tela === 'topico' ? `topico/${resto[0]}` : tela
  useEffect(() => { setMais(false); scrollTo(0, 0) }, [lugar])
  useEffect(() => { const f = (x: KeyboardEvent) => { if ((x.ctrlKey || x.metaKey) && x.key.toLowerCase() === 'k') { x.preventDefault(); setBusca(true) } else if (x.key.toLowerCase() === 'n' && !x.ctrlKey && !x.metaKey && !x.altKey && !document.querySelector('dialog[open]') && !/^(INPUT|TEXTAREA|SELECT)$/.test((x.target as HTMLElement).tagName) && !(x.target as HTMLElement).isContentEditable && estado().boasVindas) { x.preventDefault(); setCriacao('pendencia') } else if (x.altKey && +x.key >= 1 && +x.key <= NAV.length) { x.preventDefault(); ir(NAV[+x.key - 1][0]) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => pronto ? manterJunto() : undefined, [pronto])
  useEffect(() => { pc?.aoIr?.(ir) }, [])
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
      const hs = [await A.addListener('backButton', () => {
        const d = [...document.querySelectorAll('dialog[open]')].at(-1)
        if (d) d.dispatchEvent(new Event('cancel', { cancelable: true }))
        else if (location.hash && location.hash !== '#/hoje') { if (location.hash.startsWith('#/topico')) history.back(); else ir('hoje') } else void A.minimizeApp()
      }), await L.addListener('localNotificationActionPerformed', x => { const r = (x.notification.extra as { ir?: string } | undefined)?.ir; if (r) ir(r) })]
      for (const h of hs) { if (vivo) fim.push(() => void h.remove()); else void h.remove() }
    })()
    return () => { vivo = false; fim.forEach(f => f()) }
  }, [])
  const fechado = useTrancado('app'), { f: senha } = useTrava(), privado = !!senha && (senha.escopo === 'app' || tela === 'ciclo' || tela === 'treino' && resto[0] === 'corpo')
  useEffect(() => { esconder(privado) }, [privado])
  useEffect(() => { const f = () => { if (!document.hidden) void atualizarAgenda().catch(() => { /* sem internet: fica a última lista */ }) }; f(); const t = setInterval(f, 30 * 60_000); addEventListener('visibilitychange', f); return () => { clearInterval(t); removeEventListener('visibilitychange', f) } }, [])
  if (!pronto) return <BoasVindas />
  if (fechado) return <Tranca inteira />
  const parte = tela === 'topico' || tela === 'ita' || tela === 'faculdade' ? 'estudos' : tela
  const conteudo = { semana: <Semana />, ita: <Ita aba={resto[0]} />, estudos: <Estudos />, topico: <Topico id={resto[0]} aba={resto[1]} />, treino: <Treino aba={resto[0]} />, faculdade: <Faculdade />, cuidados: <Cuidados />, ciclo: <Ciclo />, espirito: <Espirito />, metas: <Metas />, ceu: <MeuCeu />, ajustes: <Ajustes aba={resto[0]} /> }[tela] ?? <Hoje criar={setCriacao} />
  // no celular, deslizar para os lados troca entre as telas da barra
  const pousa = (x: TouchEvent) => { const p = x.touches[0]; dedo.current = x.touches.length === 1 && !(x.target as HTMLElement).closest('input, select, textarea, dialog, iframe, .abas, .desliza, .tabela, .codigo, .conta, .sem-deslize, [contenteditable]') && p.clientX > 24 && p.clientX < innerWidth - 24 ? { x: p.clientX, y: p.clientY, t: Date.now() } : null }
  const solta = (x: TouchEvent) => { const a = dedo.current, i = ABAS.indexOf(tela); dedo.current = null; if (!a || i < 0) return; const p = x.changedTouches[0], dx = p.clientX - a.x, dy = p.clientY - a.y, v = ABAS[i + (dx < 0 ? 1 : -1)]; if (v && Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * .6 && Date.now() - a.t < 600) ir(v) }
  return <div className={`app${e.config.menuCurto ? ' curto' : ''}`}>{e.config.ar === 'tudo' && <Ar tipo={t.ar} fundo />}
    <a className="pular" href="#conteudo" onClick={x => { x.preventDefault(); document.getElementById('conteudo')?.focus() }}>Pular para o conteúdo</a>
    <Topo mais={mais} aoMais={() => setMais(true)} />
    <main id="conteudo" tabIndex={-1} className={`tela tela-${tela}`} onTouchStart={pousa} onTouchEnd={solta}><Segura key={tela}>{conteudo}</Segura></main>
    <div className="pe"><Avisos /><FaixaVersao /><FaixaDescanso /><FaixaFoco /></div>
    <Menu parte={parte} tela={tela} curto={!!e.config.menuCurto} aoEncurtar={() => mudar(x => { x.config.menuCurto = !x.config.menuCurto })} aoBuscar={() => setBusca(true)} aoCriar={x => x ? setLeque(true) : setCriacao('pendencia')} />
    {mais && <GavetaMais fechar={() => setMais(false)} buscar={() => setBusca(true)} />}
    {leque && <Leque fechar={() => setLeque(false)} criar={setCriacao} />}
    {criacao && <Criando o={criacao} fechar={() => setCriacao(null)} />}
    {busca && <Busca aoFechar={() => setBusca(false)} />}
  </div>
}
