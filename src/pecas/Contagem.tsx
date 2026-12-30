import { Play, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { telaAcesa, vibrar } from '../lib/nativo'
import { tocar } from '../lib/som'

/** Cronômetro de segurar a posição. Com várias vezes, dá 5 s para trocar de lado entre elas. */
export function Contagem({ seg, vezes = 1, nome, aoFim }: { seg: number; vezes?: number; nome: string; aoFim: (feitos: number) => void }) {
  const [vez, setVez] = useState(0), [desde, setD] = useState(0), [, bate] = useState(0), fim = useRef(aoFim); fim.current = aoFim
  const PAUSA = 5, s = desde ? (Date.now() - desde) / 1000 : 0, prepara = desde > 0 && s < 0
  const parar = (n: number) => { setD(0); setVez(0); telaAcesa(false, 'segura'); if (n > 0) fim.current(n) }
  useEffect(() => {
    if (!desde) return
    const t = setInterval(() => {
      const passou = (Date.now() - desde) / 1000
      if (passou >= seg) { vibrar([200, 90, 200]); tocar('feito'); if (vez + 1 < vezes) { setVez(vez + 1); setD(Date.now() + PAUSA * 1000) } else parar(seg) } else bate(n => n + 1)
    }, 200)
    return () => clearInterval(t)
  }, [desde, seg, vez, vezes])
  useEffect(() => () => telaAcesa(false, 'segura'), [])
  if (!desde) return <button type="button" className="botao-2" onClick={() => { setD(Date.now() + 3000); telaAcesa(true, 'segura') }} aria-label={`Cronometrar ${nome}`}><Play size={17} />{vezes > 1 ? `${vezes} × ${seg} s` : `Contar ${seg} s`}</button>
  return <div className="segura" role="timer" aria-label={nome}><b>{prepara ? Math.ceil(-s) : Math.max(0, Math.ceil(seg - s))}</b><span>{prepara ? vez ? 'Troque de lado' : 'Prepare-se' : 'Segure'}{vezes > 1 && `, ${vez + 1} de ${vezes}`}</span><i style={{ width: `${prepara ? 0 : Math.min(100, s / seg * 100)}%` }} /><button type="button" className="icone" aria-label="Parar o cronômetro" onClick={() => parar(vezes > 1 ? 0 : Math.max(0, Math.floor(s)))}><Square size={18} /></button></div>
}
