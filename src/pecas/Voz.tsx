import { Pause, Play, SkipBack, SkipForward, X } from 'lucide-react'
import { fecharVoz, mudarRitmo, pausar, pular, ritmo, RITMOS, useLeitura } from '../lib/voz'

/** a leitura em voz alta segue em qualquer tela, até fechar */
export function FaixaVoz() {
  const l = useLeitura(); if (!l) return null
  const r = ritmo(), f = l.faixas[l.f]
  return <div className="faixa-foco faixa-voz" role="region" aria-label="Leitura em voz alta"><span><b>{f.nome}</b><small>{l.aviso ?? `${l.titulo} · trecho ${l.t + 1} de ${f.trechos.length}`}</small></span>
    <button type="button" className="texto-botao" aria-label={`Velocidade ${r}. Mudar`} onClick={() => mudarRitmo(RITMOS[(RITMOS.indexOf(r) + 1) % RITMOS.length])}>{r.toLocaleString('pt-BR')}×</button>
    <button type="button" className="icone" aria-label="Trecho anterior" onClick={() => pular(-1)}><SkipBack size={18} /></button>
    <button type="button" className="icone" aria-label={l.tocando ? 'Pausar a leitura' : 'Continuar a leitura'} onClick={pausar}>{l.tocando ? <Pause size={20} /> : <Play size={20} />}</button>
    <button type="button" className="icone" aria-label="Próximo trecho" onClick={() => pular(1)}><SkipForward size={18} /></button>
    <button type="button" className="icone" aria-label="Fechar a leitura" onClick={fecharVoz}><X size={18} /></button></div>
}
