import { Mic } from 'lucide-react'
import { useState } from 'react'
import { dita, ouvir } from '../lib/ditar'
import { avisar } from './Ui'

/** Escreve falando. Quem transcreve é o serviço de voz do aparelho; o app só recebe o texto. */
export function Microfone({ aoTexto, dica = 'Pode falar', nome = 'Escrever falando' }: { aoTexto: (t: string) => void; dica?: string; nome?: string }) {
  const [ouve, setO] = useState(false); if (!dita()) return null
  const fala = async () => { if (ouve) return; setO(true); try { const t = await ouvir(dica); if (t) aoTexto(t); else avisar('Não ouvi nada. Tente de novo.') } catch { avisar('Este aparelho não liberou o ditado. O teclado também tem um microfone.') } finally { setO(false) } }
  return <button type="button" className={`icone microfone${ouve ? ' ouvindo' : ''}`} aria-label={ouve ? 'Ouvindo' : nome} title={nome} aria-busy={ouve} onClick={() => void fala()}><Mic size={20} /></button>
}
/** junta o que foi dito ao que já estava escrito */
export const somar = (antes: string, t: string) => antes.trim() ? `${antes.trimEnd()} ${t}` : t[0].toUpperCase() + t.slice(1)
