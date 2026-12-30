import type { ComponentType } from 'react'

/** Tela que chega depois do app abrir. Se já chegou, aparece na hora, sem piscar (o `lazy` do React pisca mesmo assim). */
const filas: (() => Promise<unknown>)[] = []
export function tarde<P extends object>(busca: () => Promise<ComponentType<P>>) {
  let Tela: ComponentType<P> | undefined, indo: Promise<void> | undefined
  // se falhar, a próxima vez tenta de novo
  const pega = () => indo ??= busca().then(t => { Tela = t }, e => { indo = undefined; throw e })
  filas.push(pega)
  let erro: unknown
  return function Tarde(p: P) { if (Tela) return <Tela {...p} />; if (erro) { const e = erro; erro = undefined; throw e } throw pega().catch(e => { erro = e }) }
}
/** traz as outras telas uma por vez, com o app já aberto, para a troca ser instantânea e funcionar sem internet */
export function adiantar() {
  let vivo = true
  const t = setTimeout(() => void (async () => { for (const f of filas) { if (!vivo) return; await f().catch(() => { /* tenta quando abrir a tela */ }); await new Promise(ok => setTimeout(ok, 30)) } })(), 1200)
  return () => { vivo = false; clearTimeout(t) }
}
