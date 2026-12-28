import { Fingerprint, Lock } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { digital, temDigital } from '../lib/nativo'
import { abrirComDigital, esperar, tentar, trancado, useTrava, type Escopo } from '../lib/trava'
import { Luma } from './Luma'

export function useTrancado(p: Escopo) { useTrava(); return trancado(p) }
export function Tranca({ inteira }: { inteira?: boolean }) {
  const { f } = useTrava(), [s, setS] = useState(''), [erro, setErro] = useState(''), [indo, setI] = useState(false), pediu = useRef(false)
  const dedo = async () => { if (await digital()) abrirComDigital() }
  useEffect(() => { if (!f?.digital || pediu.current) return; pediu.current = true; void temDigital().then(t => { if (t) void dedo() }) }, [f])
  const ok = async () => { if (!s || indo) return; const w = esperar(); if (w) return setErro(`Muitas tentativas. Espere ${w} s.`); setI(true); const certo = await tentar(s); setI(false); setS(''); if (!certo) setErro(esperar() ? 'Muitas tentativas. Espere 30 s.' : 'Não é essa. Tente de novo.') }
  return <section className={`tranca${inteira ? ' tranca-inteira' : ''}`}>{inteira ? <Luma humor="sono" tamanho={130} /> : <Lock size={30} aria-hidden="true" />}<h2>{inteira ? 'Lunário' : 'Esta parte está trancada'}</h2>
    <form onSubmit={x => { x.preventDefault(); void ok() }}><input type="password" inputMode="numeric" autoComplete="off" aria-label="Senha" placeholder="Senha" value={s} onChange={x => { setS(x.target.value); setErro('') }} autoFocus={!f?.digital} /><button className="botao cheio" disabled={!s || indo}>{indo ? 'Conferindo…' : 'Abrir'}</button></form>
    <p className="nota-p" role="status">{erro}</p>{f?.digital && <button type="button" className="botao-2" onClick={() => void dedo()}><Fingerprint size={20} />Usar a digital</button>}
    <details className="dobra"><summary>Esqueci a senha</summary><p>Digite no mesmo campo o código de volta que apareceu quando você criou a senha.</p></details></section>
}
export function Protegido({ parte, children }: { parte: Escopo; children: ReactNode }) { return useTrancado(parte) ? <Tranca /> : <>{children}</> }
