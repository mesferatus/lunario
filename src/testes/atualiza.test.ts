import { execFileSync } from 'node:child_process'
import { generateKeyPairSync } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'

type Baixar = (o: { pasta: string; pega: (u: string) => Promise<Buffer>; velha: string; minha: number; recusa?: (v: number) => boolean; fonte: string; chave: string }) => Promise<{ r: string; v?: number }>
const { baixar } = createRequire(import.meta.url)('../../pc/atualiza.cjs') as { baixar: Baixar }

test('Windows baixa o pacote, reaproveita o que não mudou e recusa arquivo trocado', async () => {
  const t = mkdtempSync(join(tmpdir(), 'lunario-')), dist = join(t, 'dist'), velha = join(t, 'velha'), pub = join(t, 'pub'), pasta = join(t, 'versoes'), k = generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
  for (const d of [dist, velha]) { mkdirSync(join(d, 'assets'), { recursive: true }); writeFileSync(join(d, 'assets/igual.js'), 'igual') }
  writeFileSync(join(dist, 'index.html'), 'nova'); writeFileSync(join(velha, 'index.html'), 'velha'); writeFileSync(join(t, 'k.pem'), k.privateKey.export({ type: 'pkcs8', format: 'pem' }))
  const empacotar = () => execFileSync('node', ['scripts/pacote.mjs', dist, '0.3.0', '0.2.0', join(t, 'k.pem'), pub], { stdio: 'pipe' }); empacotar()
  const pedidos: string[] = [], pega = (u: string) => { pedidos.push(u); return Promise.resolve(readFileSync(join(pub, u.split('?')[0]))) }, base = { pasta, pega, velha, minha: 2000, fonte: '', chave: k.publicKey.export({ type: 'spki', format: 'der' }).toString('base64') }
  expect(await baixar({ ...base, minha: 3000 })).toEqual({ r: 'atual' }); expect(await baixar({ ...base, recusa: v => v === 3000 })).toEqual({ r: 'atual' })
  expect(await baixar({ ...base, chave: generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).publicKey.export({ type: 'spki', format: 'der' }).toString('base64') })).toEqual({ r: 'erro' })
  await expect(baixar({ ...base, pega: u => u.startsWith('arquivos') ? Promise.resolve(Buffer.from('trocado')) : pega(u) })).rejects.toThrow(/veio diferente/); expect(existsSync(join(pasta, '3000'))).toBe(false)
  pedidos.length = 0; expect(await baixar(base)).toEqual({ r: 'pronta', v: 3000 }); expect(pedidos).toHaveLength(2); expect(readFileSync(join(pasta, '3000/index.html'), 'utf8')).toBe('nova'); expect(readdirSync(join(pasta, '3000/assets'))).toEqual(['igual.js'])
  writeFileSync(join(dist, 'lunario-particular.json'), '{}'); expect(empacotar).toThrow()
})
