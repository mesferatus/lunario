// Monta o pacote de atualização: node scripts/pacote.mjs <dist> <versão 1.2.3> <APK mínimo 1.2.3> <chave.pem> <saída>
// A saída tem versao.json (assinado) e arquivos/<sha256>. Quem confere é src/lib/versao.ts e pc/atualiza.cjs.
import { createHash, sign } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const [dist, v, nativo, chave, saida] = process.argv.slice(2), VER = /^\d+\.\d+\.\d+$/, numero = x => x.split('.').reduce((t, n) => t * 1000 + Number(n), 0)
if (!saida || !VER.test(v) || !VER.test(nativo) || !existsSync(join(dist, 'index.html'))) { console.error('uso: pacote.mjs <dist> <versão> <APK mínimo> <chave.pem> <saída>'); process.exit(1) }
const arquivos = readdirSync(dist, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => join(e.parentPath, e.name)).sort().map(f => ({ f, n: relative(dist, f).replaceAll('\\', '/'), h: createHash('sha256').update(readFileSync(f)).digest('hex') }))
if (arquivos.some(a => /particular|backup|\.pem$|\.keystore$/i.test(a.n))) { console.error('PARE: há arquivo pessoal ou chave nesta pasta, e o pacote é público'); process.exit(1) }
rmSync(join(saida, 'arquivos'), { recursive: true, force: true }); mkdirSync(join(saida, 'arquivos'), { recursive: true })
for (const a of arquivos) cpSync(a.f, join(saida, 'arquivos', a.h))
const dados = JSON.stringify({ v: numero(v), nativo: numero(nativo), arquivos: arquivos.map(({ n, h }) => ({ n, h })) })
writeFileSync(join(saida, 'versao.json'), JSON.stringify({ dados, ass: sign('sha256', Buffer.from(dados), { key: readFileSync(chave), dsaEncoding: 'ieee-p1363' }).toString('base64') }))
console.log(`versão ${v}: ${arquivos.length} arquivos`)
