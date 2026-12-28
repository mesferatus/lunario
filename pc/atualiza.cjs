// O programa do Windows usa os mesmos pacotes assinados do celular: baixa, confere a assinatura e o hash de cada arquivo.
// Só recebe arquivos; nada do computador é enviado.
const { createHash, createPublicKey, verify } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const CHAVE = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEgf5APC5xDzdOKzR4eeT8oPHgkK0yJpjSpde/VKvpLDAZVTyh3bT8dN74HNtTQAeqwKWuR9h3M+pXc5M2foQzCg=='
const FONTE = 'https://raw.githubusercontent.com/mesferatus/lunario/publicado/'
const NOME = /^[\w-][\w.-]*(\/[\w-][\w.-]*)*$/
const sha = b => createHash('sha256').update(b).digest('hex')

/** o anúncio, só se a assinatura for a nossa e tudo estiver no formato certo */
function lerAnuncio(txt, chave = CHAVE) {
  try {
    const { dados, ass } = JSON.parse(txt), k = createPublicKey({ key: Buffer.from(chave, 'base64'), format: 'der', type: 'spki' })
    if (!verify('sha256', Buffer.from(dados), { key: k, dsaEncoding: 'ieee-p1363' }, Buffer.from(ass, 'base64'))) return null
    const p = JSON.parse(dados)
    return Number.isInteger(p.v) && p.v > 0 && p.arquivos.some(a => a.n === 'index.html') && p.arquivos.every(a => NOME.test(a.n) && /^[0-9a-f]{64}$/.test(a.h)) ? p : null
  } catch { return null }
}
/** baixa numa pasta provisória e só depois dá o nome certo: meia versão nunca é usada */
async function baixar({ pasta, pega, velha, minha, recusa = () => false, fonte = FONTE, chave = CHAVE }) {
  const p = lerAnuncio((await pega(`${fonte}versao.json?t=${Date.now()}`)).toString('utf8'), chave)
  if (!p) return { r: 'erro' }
  if (p.v <= minha || recusa(p.v)) return { r: 'atual' }
  const fim = path.join(pasta, String(p.v)); if (fs.existsSync(path.join(fim, 'index.html'))) return { r: 'pronta', v: p.v }
  const tmp = `${fim}.tmp`; fs.rmSync(tmp, { recursive: true, force: true })
  for (const a of p.arquivos) {
    const para = path.join(tmp, a.n); let b = null
    try { const v = fs.readFileSync(path.join(velha, a.n)); if (sha(v) === a.h) b = v } catch { /* arquivo novo */ }
    b ??= await pega(`${fonte}arquivos/${a.h}`)
    if (sha(b) !== a.h) throw new Error(`arquivo ${a.n} veio diferente`)
    fs.mkdirSync(path.dirname(para), { recursive: true }); fs.writeFileSync(para, b)
  }
  fs.renameSync(tmp, fim); return { r: 'pronta', v: p.v }
}
module.exports = { lerAnuncio, baixar }
