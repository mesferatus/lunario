import { ExternalLink, Play, WifiOff } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { tituloVideo, type Video as V } from '../lib/conteudo'
import { estado, marcar, mudar, useEstado } from '../lib/estado'
import { hoje } from '../lib/datas'
import { Marca } from './Ui'

export const linkVideo = (id: string, s = 0) => `https://www.youtube.com/watch?v=${id}${s ? `&t=${s}s` : ''}`
const minuto = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
/** guarda onde parou, de 10 em 10 segundos; perto do começo ou do fim não há o que continuar */
function guardarPonto(id: string, agora: number, dura?: number) {
  const s = Math.floor(agora), fim = s < 15 || !!dura && dura - s < 20, antes = estado().pontos[id]
  if (fim ? antes !== undefined : Math.abs(s - (antes ?? 0)) >= 10) mudar(e => { if (fim) delete e.pontos[id]; else e.pontos[id] = s })
}
const nomeDe = (v: V, i: number, tipo: string) => tituloVideo(v.id) ?? (v.nota && tipo === 'Aula' ? v.nota : `${tipo} ${i + 1}`)

/** Toca dentro do app. Se o canal bloquear, a internet cair ou o vídeo sumir, avisa e aponta para o YouTube. */
function Tocador({ id, nome }: { id: string; nome: string }) {
  const [erro, setErro] = useState<string | null>(navigator.onLine ? null : 'Sem internet agora. A anotação, os cartões e os exercícios funcionam mesmo assim.'), [pronto, setP] = useState(false), [lento, setLento] = useState(false), f = useRef<HTMLIFrameElement>(null), [ini] = useState(() => estado().pontos[id] ?? 0), dura = useRef<number>()
  useEffect(() => {
    if (erro) return
    const ouvir = (x: MessageEvent) => {
      if (x.source !== f.current?.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(x.origin)) return
      let m: { event?: string; info?: unknown }; try { m = typeof x.data === 'string' ? JSON.parse(x.data) : x.data } catch { return }
      if (m.event === 'onReady' || m.event === 'initialDelivery') setP(true)
      if (m.event === 'infoDelivery' || m.event === 'initialDelivery') { const i = (m.info ?? {}) as { currentTime?: unknown; duration?: unknown }; if (typeof i.duration === 'number' && i.duration > 0) dura.current = i.duration; if (typeof i.currentTime === 'number' && i.currentTime > 0) guardarPonto(id, i.currentTime, dura.current) }
      if (m.event === 'onError') setErro([101, 150, 153].includes(Number(m.info)) ? 'Este canal não deixa o vídeo tocar dentro do app.' : 'Este vídeo não abriu aqui.')
    }
    addEventListener('message', ouvir)
    const t = setTimeout(() => setLento(true), 12_000)
    return () => { removeEventListener('message', ouvir); clearTimeout(t) }
  }, [erro, id])
  if (erro) return <div className="video-erro" role="status"><WifiOff size={26} /><p>{erro}</p><a className="botao" href={linkVideo(id)} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} />Abrir no YouTube</a><button type="button" className="texto-botao" onClick={() => { setP(false); setErro(null) }}>Tentar de novo</button></div>
  return <><div className={`video-quadro${pronto || lento ? '' : ' carregando'}`}><iframe ref={f} title={nome} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&hl=pt-BR&origin=${encodeURIComponent(location.origin)}${ini ? `&start=${ini}` : ''}`}
    onLoad={() => f.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id }), '*')} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>{lento && !pronto && <p className="nota-p" role="status">Se o vídeo não abriu, use “Abrir no YouTube” aqui embaixo.</p>}</>
}

export function Videos({ topico, videos, tipo = 'Vídeo' }: { topico: string; videos: V[]; tipo?: string }) {
  const e = useEstado(), chave = (v: V) => `video:${topico}:${v.id}`
  const [i, setI] = useState(() => Math.max(0, videos.findIndex(v => !e.checks[chave(v)]))), [toca, setT] = useState(false)
  const v = videos[i], nome = nomeDe(v, i, tipo)
  return <div className="videos">
    {toca ? <Tocador key={v.id} id={v.id} nome={nome} /> : <button type="button" className="video-capa" onClick={() => setT(true)} aria-label={`Tocar: ${nome}`}><img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" onError={x => { x.currentTarget.hidden = true }} /><span><Play size={30} fill="currentColor" /></span></button>}
    <div className="video-agora"><p><strong>{nome}</strong>{v.nota && nome !== v.nota && <small>{v.nota}</small>}{!toca && e.pontos[v.id] && <small>Continua em {minuto(e.pontos[v.id])}</small>}</p><a className="texto-botao" href={linkVideo(v.id, e.pontos[v.id])} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /><span>Abrir no YouTube</span></a></div>
    <ol className="video-lista">{videos.map((x, j) => <li key={x.id} className={j === i ? 'atual' : undefined}><Marca pequeno nome={`Já vi: ${nomeDe(x, j, tipo)}`} feito={!!e.checks[chave(x)]} aoMudar={() => marcar(chave(x), hoje())} /><button type="button" onClick={() => { setI(j); setT(true) }} aria-current={j === i || undefined}>{nomeDe(x, j, tipo)}{x.nota && nomeDe(x, j, tipo) !== x.nota && <small> · {x.nota}</small>}</button></li>)}</ol>
  </div>
}
