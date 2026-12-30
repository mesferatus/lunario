import { Camera, RefreshCw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { curta, hoje, iso } from '../lib/datas'
import { nativo } from '../lib/nativo'
import { mudarSaude, parearCelular, parearPC, separar, sincronizarAgora, temPar, usePar } from '../lib/par'
import { avisar, Campo, Chave, Folha, Secao } from './Ui'

/** o quadradinho é desenhado aqui mesmo: o código não passa por nenhum site */
function Quadro({ texto }: { texto: string }) {
  const [d, setD] = useState<{ n: number; p: string }>()
  useEffect(() => { let vivo = true; void import('qrcode-generator').then(({ default: qr }) => { const q = qr(0, 'M'); q.addData(texto, 'Alphanumeric'); q.make(); const n = q.getModuleCount(); let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x} ${y}h1v1h-1z`; if (vivo) setD({ n, p }) }); return () => { vivo = false } }, [texto])
  return d ? <svg className="quadro" viewBox={`-4 -4 ${d.n + 8} ${d.n + 8}`} role="img" aria-label="Código para o celular ler" shapeRendering="crispEdges"><rect x="-4" y="-4" width={d.n + 8} height={d.n + 8} fill="#fff" /><path d={d.p} fill="#000" /></svg> : null
}
/** acha o código numa foto, tentando alguns tamanhos */
async function lerFoto(f: Blob): Promise<string | undefined> {
  const [{ default: jsQR }, img] = await Promise.all([import('jsqr'), createImageBitmap(f, { imageOrientation: 'from-image' })])
  try {
    for (const lado of [900, 1500, 600]) {
      const k = Math.min(1, lado / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0, c.width, c.height); const r = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height); if (r?.data) return r.data
    }
  } finally { img.close() }
}
const quando = (t: string) => `${iso(new Date(t)) === hoje() ? 'hoje' : curta(iso(new Date(t)))}, às ${new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`

export function Sincronizar() {
  const s = usePar(), [abre, setAbre] = useState(false), [cod, setCod] = useState(''), [indo, setI] = useState(false), foto = useRef<HTMLInputElement>(null)
  if (!temPar) return <Secao titulo="Celular e computador"><p>Para os dois ficarem iguais, use o app do Android e o do Windows. No navegador não funciona.</p></Secao>
  const parear = async (t: string) => { setI(true); try { await parearCelular(t); setAbre(false); setCod(''); avisar('Pronto! Os dois estão iguais.') } catch (x) { avisar((x as Error).message) } finally { setI(false) } }
  const daFoto = async (f?: File) => { if (!f) return; const t = await lerFoto(f).catch(() => undefined); if (t) await parear(t); else avisar('Não achei o código na foto. Chegue mais perto ou digite.') }
  const comecar = () => { setAbre(true); if (!nativo && !s.par) void parearPC().catch(() => { void separar(); setAbre(false); avisar('Não consegui abrir a porta da rede. Reinicie o computador e tente de novo.') }) }
  return <Secao titulo="Celular e computador" id="sincronizar">{!s.par ? <><p>Os dois ficam iguais sozinhos quando estão no mesmo Wi‑Fi. Nada passa pela internet.</p><button type="button" className="botao-2" onClick={comecar}>{nativo ? 'Ligar ao computador' : 'Ligar ao celular'}</button></> : <>
    <p>{s.par.ultima ? `Iguais desde ${quando(s.par.ultima)}.` : 'Esperando o celular.'}</p>{s.erro && <p className="nota-p" role="status">{s.erro}</p>}
    <Chave nome="Incluir saúde e diário" sub="Corpo, ciclo, sono, humor, cardio, água, remédios, refeições e as páginas do diário. Só vai se estiver ligado nos dois. Desligar depois não apaga o que já foi" on={s.par.saude} aoMudar={v => void mudarSaude(v)} />
    <div className="linha-botoes">{nativo ? <button type="button" className="botao-2" disabled={s.indo} onClick={() => void sincronizarAgora()}><RefreshCw size={18} />{s.indo ? 'Sincronizando…' : 'Sincronizar agora'}</button> : <button type="button" className="botao-2" onClick={() => setAbre(true)}>Mostrar o código</button>}<button type="button" className="texto-botao" onClick={() => void separar().then(() => avisar('Separados. Cada um segue com os seus dados.'))}>Separar</button></div></>}
    {abre && (nativo ? <Folha titulo="Ligar ao computador" aoFechar={() => setAbre(false)}><ol className="passos"><li>Abra o Lunário no computador, em Ajustes, Celular e computador.</li><li>Toque em Ligar ao celular.</li><li>Fotografe o quadrado que aparece ou digite o código.</li></ol>
      <button type="button" className="botao cheio" disabled={indo} onClick={() => foto.current?.click()}><Camera size={19} />{indo ? 'Ligando…' : 'Fotografar o código'}</button><input ref={foto} type="file" accept="image/*" capture="environment" hidden onChange={x => { const f = x.target.files?.[0]; x.target.value = ''; void daFoto(f) }} />
      <form className="coluna" onSubmit={x => { x.preventDefault(); void parear(cod) }}><Campo nome="Ou digite o código"><input value={cod} onChange={x => setCod(x.target.value)} autoCapitalize="characters" autoComplete="off" spellCheck={false} /></Campo><button className="botao-2 cheio" disabled={indo || !cod.trim()}>Ligar</button></form></Folha>
      : <Folha titulo="Ligar ao celular" aoFechar={() => setAbre(false)}>{s.codigo ? <><p>No celular, abra Ajustes, Celular e computador, e fotografe este quadrado.</p><Quadro texto={s.codigo.replace(/-/g, '')} /><p className="codigo-volta" data-testid="codigo-par">{s.codigo}</p><p className="nota-p">Se o Windows perguntar, deixe o Lunário usar redes privadas. Quem tiver este código consegue ler seus dados, então não mande para ninguém.</p></> : <p>{s.erro || 'Preparando o código…'}</p>}</Folha>)}</Secao>
}
