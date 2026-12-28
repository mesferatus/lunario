// O computador espera o celular no Wi‑Fi de casa. Aqui só passam bytes cifrados: quem abre e fecha o conteúdo é a tela, com a chave do pareamento.
const net = require('node:net')
const dgram = require('node:dgram')
const os = require('node:os')
const { randomBytes } = require('node:crypto')

const PORTA = 47815, MAIOR = 48 * 1024 * 1024, PRAZO = 40_000, OLA = Buffer.from('LUNARIO?'), AQUI = Buffer.from('LUNARIO!')
/** o endereço por onde este computador sai para a rede; ligar um UDP não manda nada, só escolhe a placa */
const meuIp = () => new Promise(ok => {
  const s = dgram.createSocket('udp4'), fim = ip => { try { s.close() } catch { /* já fechou */ } ok(ip) }
  const reserva = () => Object.values(os.networkInterfaces()).flat().find(i => i && i.family === 'IPv4' && !i.internal)?.address
  s.on('error', () => fim(reserva())); s.connect(9, '192.0.2.1', () => { const { address } = s.address(); fim(address && address !== '0.0.0.0' ? address : reserva()) })
})
/** Cada conversa: o computador manda 16 bytes de desafio, o celular manda tamanho e pedido, o computador devolve tamanho e resposta. */
function ligar({ id, responder, porta = PORTA }) {
  let vivos = 0; const abertas = new Set()
  const tcp = net.createServer(c => {
    if (vivos >= 4) return c.destroy()
    vivos++; abertas.add(c); c.on('close', () => { vivos--; abertas.delete(c) }); c.on('error', () => c.destroy()); c.setTimeout(PRAZO, () => c.destroy())
    const desafio = randomBytes(16), partes = []; let n = 0, total = -1, atendeu = false
    c.write(desafio)
    c.on('data', d => {
      if (atendeu) return c.destroy()
      partes.push(d); n += d.length
      if (total < 0 && n >= 4) { total = Buffer.concat(partes).readUInt32BE(0); if (!total || total > MAIOR) return c.destroy() }
      if (total < 0 || n < total + 4) return
      if (n > total + 4) return c.destroy()
      atendeu = true
      Promise.resolve(responder(desafio, Buffer.concat(partes).subarray(4))).then(r => { if (!r) return c.destroy(); const t = Buffer.alloc(4); t.writeUInt32BE(r.length); c.write(t); c.end(Buffer.from(r)) }, () => c.destroy())
    })
  })
  // se o roteador trocar o endereço do computador, o celular pergunta na rede quem é o par dele
  const udp = dgram.createSocket({ type: 'udp4', reuseAddr: true }), meu = Buffer.from(id)
  udp.on('message', (m, de) => { if (m.length === 16 && m.subarray(0, 8).equals(OLA) && m.subarray(8).equals(meu)) udp.send(Buffer.concat([AQUI, meu]), de.port, de.address) })
  udp.on('error', () => { try { udp.close() } catch { /* sem a busca, vale o último endereço */ } })
  return new Promise((ok, nao) => {
    tcp.once('error', nao)
    tcp.listen(porta, '0.0.0.0', () => { try { udp.bind(porta) } catch { /* idem */ } ; ok({ porta: tcp.address().port, desligar: () => { tcp.close(); for (const c of abertas) c.destroy(); try { udp.close() } catch { /* já fechou */ } } }) })
  })
}
module.exports = { ligar, meuIp, PORTA }
