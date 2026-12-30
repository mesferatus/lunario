import { useEffect, useState } from 'react'
import { hoje } from '../lib/datas'
import { roupaHoje } from '../lib/epoca'
import { estado } from '../lib/estado'
import { useTema } from '../lib/tema'
import { Luma, type Humor } from './Luma'
import { lumaFaz, type Gesto } from './LumaViva'

/** Uma visita rápida da Luma no canto da tela, para torcer na hora certa. Não recebe toque e some sozinha. */
interface Recado { texto: string; humor: Humor; vez: number }
let vez = 0
export function lumaVem(texto: string, humor: Humor = 'festa', gesto?: Gesto) { if (estado().config.esconderLuma) return; dispatchEvent(new CustomEvent('lunario:visita', { detail: { texto, humor, vez: ++vez } })); if (gesto) lumaFaz(gesto) }
export function Visita() {
  const [r, setR] = useState<Recado | null>(null), t = useTema(), c = estado().config
  useEffect(() => { const f = (x: Event) => setR((x as CustomEvent<Recado>).detail); addEventListener('lunario:visita', f); return () => removeEventListener('lunario:visita', f) }, [])
  useEffect(() => { if (!r) return; const x = setTimeout(() => setR(null), 4600); return () => clearTimeout(x) }, [r])
  return <div className="visita" role="status">{r && <div key={r.vez}><p className="balao">{r.texto}</p><Luma humor={r.humor} roupa={roupaHoje(c, t.roupa, hoje())} tamanho={86} nome={c.nomeLuma} /></div>}</div>
}
