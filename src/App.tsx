import { Search } from 'lucide-react'
import { Component, useEffect, useState, type ReactNode } from 'react'
import { Avisos, Folha } from './pecas/Ui'
import { Ar } from './pecas/Ceu'
import { FaixaFoco } from './pecas/Foco'
import { FaixaVersao } from './pecas/Atualizacao'
import { Luma } from './pecas/Luma'
import { agendar } from './lib/avisos'
import { copiaDoDia, exportar } from './lib/backup'
import { hoje } from './lib/datas'
import { assinar, estado, useEstado } from './lib/estado'
import { atualizarWidget, nativo } from './lib/nativo'
import { diasDoWidget } from './lib/widget'
import { ir, useRota } from './lib/rota'
import { useTema, vestir } from './lib/tema'
import { abriuBem, atualizarSozinho } from './lib/versao'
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
import { BoasVindas } from './telas/BoasVindas'
import { Busca } from './telas/Busca'
import { TOPICOS } from './lib/conteudo'

// ícones da casa, no mesmo traço dos desenhos do almanaque
const TRACO: Record<string, string> = {
  hoje: 'M15.5 3.500a9 9 0 1 0 5 12.500A7.5 7.5 0 0 1 15.5 3.500ZM19 4v4M17 6h4',
  semana: 'M12 3a4 4 0 1 0 .1 0M4 13a2.5 2.5 0 1 0 .1 0M20 13a2.5 2.5 0 1 0 .1 0M8.5 18a2.5 2.5 0 1 0 .1 0M15.5 18a2.5 2.5 0 1 0 .1 0',
  ita: 'M12 2.500l2.2 7.3 7.3 2.2-7.3 2.200L12 21.500l-2.2-7.300L2.5 12l7.3-2.200ZM19 4l-2 2M5 20l2-2M5 4l2 2M19 20l-2-2',
  estudos: 'M12 7C9.5 5 6 4.5 3 5v13.500c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2V5c-3-.5-6.5 0-9 2ZM12 7v13.500M6 9.500c1.2 0 2.3.2 3.3.7M18 9.500c-1.2 0-2.3.2-3.3.7',
  treino: 'M12 21c0-8 2-12 8-15.500C20.5 13 18 17 12 21ZM12 21C12 14 10 10.5 4 8c-.5 6 2 10 8 13ZM12 21V9M12 5.500V3',
  mais: 'M5 12a1.2 1.2 0 1 0 .1 0M12 12a1.2 1.2 0 1 0 .1 0M19 12a1.2 1.2 0 1 0 .1 0',
  faculdade: 'M12 4 2.5 9 12 14l9.5-5ZM6.5 11.500V17c3 2.5 8 2.5 11 0v-5.500M21.5 9v6',
  cuidados: 'M12 21C5 16 3 12.5 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-2 7-9 12Z',
  espirito: 'M2.5 12C7 5.5 17 5.5 21.5 12 17 18.5 7 18.5 2.5 12ZM12 9a3 3 0 1 0 .1 0M12 2v2M12 20v2M5 4l1 1.500M19 4l-1 1.5',
  metas: 'M5 21V4c4-2 7 2 14 0v10c-7 2-10-2-14 0',
  ceu: 'M4 17 9 8l6 5 5-9M4 17h.1M9 8h.1M15 13h.1M20 4h.1M8 20h.1M18 19h.1',
  ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 .1 0M9 15a2 2 0 1 0 .1 0',
}
const Traco = ({ k }: { k: string }) => <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={TRACO[k]} /></svg>
const NAV: [string, string][] = [['hoje', 'Hoje'], ['semana', 'Semana'], ['ita', 'ITA'], ['estudos', 'Estudos'], ['treino', 'Treino']]
const MAIS: [string, string][] = [['faculdade', 'Faculdade'], ['cuidados', 'Cuidados'], ['espirito', 'Espiritualidade'], ['metas', 'Metas e datas'], ['ceu', 'Meu céu'], ['ajustes', 'Ajustes']]

class Segura extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() { return { erro: true } }
  render() { return this.state.erro ? <div className="vazio"><Luma humor="sono" /><p>Esta tela tropeçou, mas os seus dados estão guardados.</p><button type="button" className="botao" onClick={() => { this.setState({ erro: false }); ir('hoje') }}>Voltar para Hoje</button><button type="button" className="botao-2" onClick={() => void exportar()}>Exportar um backup</button></div> : this.props.children }
}

export function App() {
  const e = useEstado(), { tela, resto } = useRota(), t = useTema(), [mais, setMais] = useState(false), [busca, setBusca] = useState(false), pouco = e.config.pouco, pronto = !!e.boasVindas
  useEffect(() => { vestir(t) }, [t])
  useEffect(() => { document.documentElement.classList.toggle('pouco', pouco) }, [pouco])
  const lugar = tela === 'topico' ? `topico/${resto[0]}` : tela
  useEffect(() => { setMais(false); scrollTo(0, 0) }, [lugar])
  useEffect(() => { const f = (x: KeyboardEvent) => { if ((x.ctrlKey || x.metaKey) && x.key.toLowerCase() === 'k') { x.preventDefault(); setBusca(true) } else if (x.altKey && +x.key >= 1 && +x.key <= NAV.length) { x.preventDefault(); ir(NAV[+x.key - 1][0]) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => { void abriuBem(); return atualizarSozinho() }, [])
  useEffect(() => {
    if (!pronto) return
    void copiaDoDia()
    let t: ReturnType<typeof setTimeout>
    const sincroniza = () => { clearTimeout(t); t = setTimeout(() => {
      const x = estado()
      void agendar(x).catch(() => { /* tenta de novo na próxima mudança */ })
      atualizarWidget(() => diasDoWidget(x, hoje()))
    }, 900) }
    sincroniza()
    const solta = assinar(sincroniza), volta = () => { if (!document.hidden) { sincroniza(); void copiaDoDia() } }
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
  if (!pronto) return <BoasVindas />
  const parte = tela === 'topico' ? TOPICOS.get(resto[0])?.p.id === 'ita' ? 'ita' : 'estudos' : tela, noMais = MAIS.some(m => m[0] === tela)
  const conteudo = { semana: <Semana />, ita: <Ita aba={resto[0]} />, estudos: <Estudos />, topico: <Topico id={resto[0]} />, treino: <Treino aba={resto[0]} />, faculdade: <Faculdade />, cuidados: <Cuidados />, espirito: <Espirito />, metas: <Metas />, ceu: <MeuCeu />, ajustes: <Ajustes /> }[tela] ?? <Hoje />
  return <div className="app">{e.config.ar === 'tudo' && <Ar tipo={t.ar} fundo />}
    <a className="pular" href="#conteudo" onClick={x => { x.preventDefault(); document.getElementById('conteudo')?.focus() }}>Pular para o conteúdo</a>
    <main id="conteudo" tabIndex={-1} className={`tela tela-${tela}`}><Segura key={tela}>{conteudo}</Segura></main>
    <button type="button" className="icone buscar" aria-label="Buscar" onClick={() => setBusca(true)}><Search size={21} /></button>
    <div className="pe"><Avisos /><FaixaVersao /><FaixaDescanso /><FaixaFoco />
      <nav aria-label="Principal">{NAV.map(([k, n]) => <button type="button" key={k} aria-current={parte === k ? 'page' : undefined} onClick={() => { if (parte === k && tela !== 'topico') scrollTo({ top: 0, behavior: 'smooth' }); else ir(k) }}><Traco k={k} />{n}</button>)}<button type="button" aria-current={noMais ? 'page' : undefined} aria-expanded={mais} onClick={() => setMais(true)}><Traco k="mais" />Mais</button></nav></div>
    {mais && <Folha titulo="Mais" aoFechar={() => setMais(false)}><ul className="mais">{MAIS.map(([k, n]) => <li key={k}><button type="button" onClick={() => { setMais(false); ir(k) }}><Traco k={k} />{n}</button></li>)}</ul></Folha>}
    {busca && <Busca aoFechar={() => setBusca(false)} />}
  </div>
}
