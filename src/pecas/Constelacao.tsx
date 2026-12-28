import type { Modulo } from '../lib/conteudo'
import { progresso } from '../lib/conteudo'
import { desenhoDe } from '../dados/constelacoes'
import { useEstado } from '../lib/estado'

/** Cada passo concluído acende estrelas; com o módulo completo, o desenho aparece inteiro. */
export function Constelacao({ m, tamanho = 120, nova }: { m: Modulo; tamanho?: number; nova?: boolean }) {
  const e = useEstado(), d = desenhoDe(m.id), { feitos, total } = progresso(e, m), acesas = total ? Math.round(d.p.length * feitos / total) : 0
  return <svg className="constelacao" viewBox="0 0 100 100" width={tamanho} height={tamanho} role="img" aria-label={`Constelação: ${acesas} de ${d.p.length} estrelas acesas${feitos === total ? `, ${d.nome}` : ''}`}>
    {d.l.map(([a, b], i) => <line key={i} x1={d.p[a][0]} y1={d.p[a][1]} x2={d.p[b][0]} y2={d.p[b][1]} className={a < acesas && b < acesas ? 'acesa' : undefined} />)}
    {d.p.map(([x, y], i) => i < acesas ? <path key={i} className={nova && i === acesas - 1 ? 'estrela nasce' : 'estrela'} style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 5}l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.400Z`} /> : <circle key={i} cx={x} cy={y} r="1.3" />)}
  </svg>
}
