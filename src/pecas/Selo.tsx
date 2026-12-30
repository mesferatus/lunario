import { memo } from 'react'
import { desenhoDaRoda, desenhoDoSimbolo, seloDe } from '../dados/selos'

/** O símbolo do tema, na cor do texto em volta. Os desenhos são nossos, nunca texto de fora. */
export const Simbolo = memo(function Simbolo({ id, t = 24 }: { id: string; t?: number }) {
  return seloDe(id) ? <i className="simbolo" style={{ width: t, height: t }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: desenhoDoSimbolo(id) }} /> : null
})
/** A roda mágica do tema, girando devagar. Com `centro`, traz o símbolo no meio. */
export const RodaMagica = memo(function RodaMagica({ id, centro, classe = '' }: { id: string; centro?: boolean; classe?: string }) {
  return seloDe(id) ? <span className={`roda-magica ${classe}`} aria-hidden="true"><i dangerouslySetInnerHTML={{ __html: desenhoDaRoda(id) }} />{centro && <b dangerouslySetInnerHTML={{ __html: desenhoDoSimbolo(id) }} />}</span> : null
})
