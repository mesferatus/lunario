import { expect, it } from 'vitest'
import { PARTES } from '../lib/conteudo'
import { contaLinks, separarLinks } from '../pecas/Links'
import { cabem } from '../pecas/Ui'

it('nenhum link nem nome se perde ao virar lista', () => {
  const ts = PARTES.flatMap(p => p.modulos.flatMap(m => m.topicos)), textos = [...ts.flatMap(t => [t.fontes, t.guias, t.depois]), ...PARTES.flatMap(p => [p.intro, ...p.modulos.map(m => m.intro)])].filter(Boolean)
  expect(textos.length).toBeGreaterThan(50)
  for (const s of textos) { const r = separarLinks(s), tudo = [...r.texto, ...r.links.flatMap(l => [l.nome, l.url])].join(' '); expect(r.links.length + contaLinks(r.texto.join(' '))).toBe(contaLinks(s)); for (const w of s.match(/[\p{L}\d]{3,}/gu) ?? []) expect(tudo).toContain(w) }
})
it('as abas que não cabem vão para o Mais, e sempre sobra uma à vista', () => {
  const xs = ['Módulos', 'Provas', 'Apostilas', 'Mapa', 'Inglês', 'Erros', 'Fórmulas', 'Leituras', 'Tese']
  expect(cabem(['Mês', 'Semana', 'Lista', 'Ano'], 328)).toBe(4); const n = cabem(xs, 361); expect(n).toBeGreaterThan(2); expect(n).toBeLessThan(9); expect(cabem(xs, 120)).toBe(1); expect(cabem(xs, 2000)).toBe(9)
})
