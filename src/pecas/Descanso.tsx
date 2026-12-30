import { Square } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { avisarFim } from '../lib/avisos'
import { vibrar } from '../lib/nativo'
import { avisar } from './Ui'

/** o descanso entre as séries continua contando em qualquer tela */
let fim = 0; const fs = new Set<() => void>()
export const descansar = (s: number) => { fim = s ? Date.now() + s * 1000 : 0; void avisarFim('descanso', fim).catch(() => { /* sem permissão: fica só a faixa */ }); fs.forEach(f => f()) }
export function FaixaDescanso() {
  const ate = useSyncExternalStore(f => { fs.add(f); return () => { fs.delete(f) } }, () => fim), [, bate] = useState(0)
  useEffect(() => { if (!ate) return; const t = setInterval(() => { bate(n => n + 1); if (Date.now() >= ate) { vibrar([250, 120, 250]); descansar(0); avisar('Descanso terminado. Próxima série!') } }, 250); return () => clearInterval(t) }, [ate])
  if (!ate) return null
  const s = Math.max(0, Math.ceil((ate - Date.now()) / 1000))
  return <div className="faixa-foco faixa-tempo"><span><b>{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</b> de descanso</span><button type="button" className="texto-botao" onClick={() => descansar(s + 30)}>+30 s</button><button type="button" className="icone" aria-label="Parar o descanso" onClick={() => descansar(0)}><Square size={18} /></button></div>
}
