import { useEffect, useRef, useState } from 'react'
import { relogio } from '../lib/cardio'
import { daqui, mudarDaqui } from '../lib/aparelho'
import { mudar } from '../lib/estado'
import { somaGps, type Ponto } from '../lib/plano'
import type { CardioAberto } from '../lib/tipos'
import { Chave, mostra } from './Ui'

export const AR_LIVRE = ['caminhada', 'corrida', 'bicicleta']
/** Soma a distância enquanto a tela está aberta. Só o total fica guardado, nunca o caminho. */
export function Percurso({ c, s }: { c: CardioAberto; s: number }) {
  const [liga, setL] = useState(() => !!daqui().gps), [estado, setE] = useState<'' | 'procura' | 'ok' | 'fraco' | 'negado'>(''), antes = useRef<Ponto | null>(null), corre = !!c.desde
  useEffect(() => {
    if (!liga || !corre) { antes.current = null; return }
    if (!('geolocation' in navigator)) return setE('negado')
    setE('procura')
    const id = navigator.geolocation.watchPosition(p => {
      const r = somaGps(antes.current, { lat: p.coords.latitude, lon: p.coords.longitude, prec: p.coords.accuracy, quando: p.timestamp }); antes.current = r.ponto; setE(p.coords.accuracy > 25 ? 'fraco' : 'ok')
      if (r.m) mudar(e => { if (e.cardioAberto) e.cardioAberto.km = (e.cardioAberto.km ?? 0) + r.m / 1000 })
    }, x => setE(x.code === 1 ? 'negado' : 'fraco'), { enableHighAccuracy: true, maximumAge: 2000, timeout: 30000 })
    return () => navigator.geolocation.clearWatch(id)
  }, [liga, corre])
  const km = c.km ?? 0
  return <section className="cartaz percurso"><Chave nome="Medir a distância pelo GPS" on={liga} aoMudar={v => { setL(v); mudarDaqui({ gps: v }) }} />
    {(liga || km > 0) && <p className="percurso-km"><b>{mostra(+km.toFixed(2), 2) || '0'} km</b>{km > .1 && <span>{c.tipo === 'bicicleta' ? `${mostra(+(km / s * 3600).toFixed(1), 1)} km/h` : `${relogio(Math.round(s / km))} por km`}</span>}</p>}
    {liga && <p className="nota-p" role="status">{!corre ? 'Em pausa, a distância não conta.' : estado === 'negado' ? 'O celular não liberou a localização. Dá para permitir nas configurações dele, ou digitar a distância no fim.' : estado === 'fraco' ? 'Sinal fraco. Num lugar aberto ele melhora.' : estado === 'ok' ? 'Deixe esta tela aberta. Só o total é guardado, não o caminho.' : 'Procurando o sinal…'}</p>}</section>
}
