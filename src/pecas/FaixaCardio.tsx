import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { avisarFim } from '../lib/avisos'
import { corridoDe, pausar, relogio, tipoDe } from '../lib/cardio'
import { estado, mudar, useEstado } from '../lib/estado'
import { vibrar } from '../lib/nativo'
import { ir } from '../lib/rota'
import type { CardioAberto } from '../lib/tipos'

/** a meta avisa mesmo com a tela apagada; em pausa, não */
export const agendar = () => { const c = estado().cardioAberto; void avisarFim('cardio', c?.desde && c.meta ? c.desde + (c.meta * 60 - c.corrido) * 1000 : 0).catch(() => { /* sem permissão: fica só a tela */ }) }
export const alternar = () => { mudar(e => { const c = e.cardioAberto; if (!c) return; if (c.desde) pausar(c); else c.desde = Date.now() }); vibrar(); agendar() }
export const useSegundos = (c?: CardioAberto) => { const [, bate] = useState(0), corre = !!c?.desde; useEffect(() => { if (!corre) return; const t = setInterval(() => bate(n => n + 1), 500); return () => clearInterval(t) }, [corre]); return c ? corridoDe(c) : 0 }

/** faixa no pé das outras telas enquanto a sessão corre */
export function FaixaCardio({ aqui }: { aqui: boolean }) {
  const c = useEstado().cardioAberto, s = useSegundos(aqui ? undefined : c); if (!c || aqui) return null
  return <div className="faixa-foco faixa-tempo"><button type="button" className="faixa-abre" onClick={() => ir('treino/cardio')}><b>{relogio(s)}</b> {tipoDe(c.tipo).nome}{!c.desde && ', em pausa'}</button><button type="button" className="icone" aria-label={c.desde ? 'Pausar o cardio' : 'Continuar o cardio'} onClick={alternar}>{c.desde ? <Pause size={19} /> : <Play size={19} />}</button></div>
}
