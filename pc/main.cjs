// Lunário para Windows: uma janela com o app inteiro dentro. Os dados ficam no perfil do usuário e sobrevivem às atualizações.
const { app, BrowserWindow, ipcMain, Menu, nativeImage, net, Notification, protocol, screen, session, shell, Tray } = require('electron')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { baixar } = require('./atualiza.cjs')
const rede = require('./rede.cjs')

const TESTE = (process.argv.find(a => a.startsWith('--teste-fumaca=')) ?? '').slice(15)
if (TESTE) app.setPath('userData', path.join(app.getPath('temp'), `lunario-teste-${process.pid}`))
const fim = (ok, msg) => { fs.writeFileSync(TESTE, `${ok ? 'OK' : 'FALHOU'} ${msg}`); app.exit(ok ? 0 : 1) }

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }])
const CASA = 'app://lunario/', ICONE = path.join(__dirname, 'icon.png'), DADOS = app.getPath('userData'), LUGAR = path.join(DADOS, 'janela.json')
const ler = () => { try { return JSON.parse(fs.readFileSync(LUGAR, 'utf8')) } catch { return null } }
/** a posição guardada pode ser de um monitor que não está mais ligado */
const cabe = b => b && screen.getAllDisplays().some(({ workArea: a }) => b.x + b.width > a.x + 60 && b.x < a.x + a.width - 60 && b.y >= a.y - 20 && b.y < a.y + a.height - 60)
let win = null

// ---------- de qual pasta o app abre ----------
const VERSOES = path.join(DADOS, 'versoes'), VERSAO = path.join(DADOS, 'versao.json'), DE_FABRICA = path.join(__dirname, 'app')
const vFabrica = app.getVersion().split('.').reduce((t, n) => t * 1000 + Number(n), 0)
const notas = () => { try { return JSON.parse(fs.readFileSync(VERSAO, 'utf8')) } catch { return {} } }
const anotar = p => { try { fs.writeFileSync(VERSAO, JSON.stringify({ ...notas(), ...p })) } catch { /* disco cheio: tenta na próxima */ } }
const ruim = v => (notas().ruins ?? []).includes(v)
const pastaDe = v => v > vFabrica ? path.join(VERSOES, String(v)) : DE_FABRICA
/** a mais nova que já foi baixada inteira; sem nenhuma, a que veio no instalador */
const melhor = () => { try { return Math.max(vFabrica, ...fs.readdirSync(VERSOES).filter(n => /^\d+$/.test(n)).map(Number).filter(v => v > vFabrica && !ruim(v) && fs.existsSync(path.join(VERSOES, String(v), 'index.html')))) } catch { return vFabrica } }
let emUso = melhor(), espera, buscando
/** a tela avisa que abriu; se não avisar em 25 s, a versão baixada é descartada e volta a anterior */
function vigiar() { clearTimeout(espera); if (emUso !== vFabrica) espera = setTimeout(() => { anotar({ ruins: [...(notas().ruins ?? []), emUso].slice(-20) }); emUso = melhor(); recarregar() }, 25_000) }
function recarregar() { win?.webContents.reloadIgnoringCache(); vigiar() }
const pega = async url => { const r = await net.fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return Buffer.from(await r.arrayBuffer()) }
const procurar = extra => buscando ??= baixar({ pasta: VERSOES, pega, velha: pastaDe(emUso), minha: emUso, recusa: ruim, ...extra }).catch(() => ({ r: 'erro' })).finally(() => { buscando = undefined })
function aplicar() {
  const v = melhor(); if (v <= emUso) return false
  emUso = v; recarregar(); return true
}
const faxina = () => { try { for (const n of fs.readdirSync(VERSOES)) if (n !== String(emUso)) fs.rmSync(path.join(VERSOES, n), { recursive: true, force: true }) } catch { /* nenhuma baixada */ } }
ipcMain.handle('procurar', () => procurar())
ipcMain.handle('aplicar', aplicar)
// só o endereço secreto do Google Agenda, só leitura
ipcMain.handle('agenda', async (e, url) => {
  if (e.sender !== win?.webContents || !/^https:\/\/calendar\.google\.com\/calendar\/ical\/[^\s?#]+\.ics$/.test(String(url))) throw new Error('Endereço recusado.')
  return (await pega(url)).toString('utf8')
})
// ---------- celular no mesmo Wi‑Fi ----------
let servico = null, pedidos = new Map(), nPedido = 0
const daTela = e => { if (e.sender !== win?.webContents) throw new Error('Pedido recusado.') }
const responder = (desafio, corpo) => new Promise(ok => {
  if (!win || win.isDestroyed()) return ok(null)
  const n = ++nPedido, t = setTimeout(() => { pedidos.delete(n); ok(null) }, 35_000)
  pedidos.set(n, r => { clearTimeout(t); pedidos.delete(n); ok(r) }); win.webContents.send('sinc-pedido', n, desafio, corpo)
})
ipcMain.on('sinc-resposta', (e, n, r) => { if (e.sender === win?.webContents) pedidos.get(n)?.(r) })
ipcMain.handle('sinc-ligar', async (e, id) => { daTela(e); servico?.desligar(); servico = null; servico = await rede.ligar({ id: Buffer.from(id), responder }); return { ip: await rede.meuIp(), porta: servico.porta } })
ipcMain.handle('sinc-desligar', e => { daTela(e); servico?.desligar(); servico = null })

// ---------- cópia do dia em Documentos\\Lunario ----------
ipcMain.handle('copiar', (e, nome, texto) => {
  daTela(e); if (!/^lunario-\d{4}-\d{2}-\d{2}\.json$/.test(nome) || typeof texto !== 'string') throw new Error('Nome recusado.')
  const pasta = path.join(app.getPath('documents'), 'Lunario'); fs.mkdirSync(pasta, { recursive: true })
  fs.writeFileSync(path.join(pasta, `${nome}.parte`), texto); fs.renameSync(path.join(pasta, `${nome}.parte`), path.join(pasta, nome))
  for (const v of fs.readdirSync(pasta).filter(n => /^lunario-\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort().slice(0, -3)) fs.rmSync(path.join(pasta, v), { force: true })
  return pasta
})

// ---------- lembretes: com eles ligados, fechar a janela deixa a lua perto do relógio ----------
let avisos = [], fica = false, saindo = false, bandeja = null, vistos = new Set()
const mostrar = r => { if (!win || win.isDestroyed()) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); if (r) win.webContents.send('ir', r) }
function bater() {
  const agora = Date.now()
  for (const a of avisos) {
    // depois de o computador dormir, só vale o que venceu há pouco
    const k = `${a.quando}:${a.titulo}`; if (a.quando > agora || a.quando < agora - 15 * 60_000 || vistos.has(k)) continue
    vistos.add(k); const n = new Notification({ title: a.titulo, body: a.texto, icon: ICONE }); n.on('click', () => mostrar(a.ir)); n.show()
  }
}
setInterval(bater, 15_000)
ipcMain.handle('avisos', (e, xs, ligado) => {
  daTela(e); avisos = (Array.isArray(xs) ? xs : []).slice(0, 200).map(a => ({ quando: Number(a.quando), titulo: String(a.titulo).slice(0, 120), texto: String(a.texto).slice(0, 300), ir: /^[a-z]+$/.test(a.ir) ? a.ir : 'hoje' }))
  if (fica === !!ligado) return
  fica = !!ligado; if (app.isPackaged && !TESTE) app.setLoginItemSettings({ openAtLogin: fica, args: ['--escondido'] })
  if (fica && !bandeja) {
    bandeja = new Tray(icone ?? ICONE); bandeja.setToolTip('Lunário'); bandeja.on('click', () => mostrar())
    bandeja.setContextMenu(Menu.buildFromTemplate([{ label: 'Abrir o Lunário', click: () => mostrar() }, { label: 'Sair', click: () => { saindo = true; app.quit() } }]))
  } else if (!fica && bandeja) { bandeja.destroy(); bandeja = null }
})
// o ícone acompanha o tema: só aceita um PNG pequeno, vindo da nossa tela
let icone = null
ipcMain.on('icone', (e, png) => { if (e.sender !== win?.webContents || typeof png !== 'string' || png.length > 400_000 || !png.startsWith('data:image/png;base64,')) return; const x = nativeImage.createFromDataURL(png); if (x.isEmpty()) return; icone = x; win.setIcon(x); bandeja?.setImage(x) })
ipcMain.on('pronto', (e, v) => { if (e.sender === win?.webContents && v === emUso) clearTimeout(espera) })

function abrir() {
  const lugar = ler()
  win = new BrowserWindow({ ...(cabe(lugar) ? lugar : { width: 1080, height: 820 }), minWidth: 380, minHeight: 560, show: false, icon: ICONE, title: 'Lunário', backgroundColor: '#0b0806', webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, backgroundThrottling: false } })
  win.once('ready-to-show', () => { if (!process.argv.includes('--escondido')) win.show() })
  win.on('close', e => {
    if (fica && !saindo) { e.preventDefault(); win.hide() }
    try { fs.writeFileSync(LUGAR, JSON.stringify(win.getNormalBounds())) } catch { /* perde só a posição da janela */ } })
  // links de fora abrem no navegador da pessoa; a janela nunca sai do app
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) void shell.openExternal(url); return { action: 'deny' } })
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(CASA)) e.preventDefault() })
  void win.loadURL(CASA); vigiar()
}

if (!TESTE && !app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => mostrar()); app.on('before-quit', () => { saindo = true })
  app.on('window-all-closed', () => app.quit()); app.setAppUserModelId('com.lunario.app')
  void app.whenReady().then(() => {
    Menu.setApplicationMenu(null)
    protocol.handle('app', req => {
      const p = decodeURIComponent(new URL(req.url).pathname), PASTA = pastaDe(emUso), f = path.join(PASTA, p === '/' ? 'index.html' : p)
      return f.startsWith(PASTA + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).toString()) : new Response('', { status: 404 })
    })
    // o YouTube só toca dentro de outro app quando sabe de onde vem o pedido
    session.defaultSession.webRequest.onBeforeSendHeaders({ urls: ['https://www.youtube-nocookie.com/embed/*'] }, (d, ok) => ok({ requestHeaders: { ...d.requestHeaders, Referer: 'https://github.com/mesferatus/lunario' } }))
    faxina(); abrir()
    if (TESTE) testar()
  })
}
/** o Actions abre o .exe de verdade: a tela carregou? baixa, troca e guarda os dados? descarta a versão que não abre? */
function testar() {
  const erros = [], fonte = 'http://127.0.0.1:8123/', { chave, boa, quebrada } = JSON.parse(fs.readFileSync(process.env.LUNARIO_TESTE, 'utf8'))
  const js = c => win.webContents.executeJavaScript(c), dorme = ms => new Promise(ok => setTimeout(ok, ms)), confere = (ok, o) => { if (!ok) throw new Error(o) }
  win.webContents.on('console-message', e => { if (e.level === 'error') erros.push(e.message) })
  win.webContents.on('render-process-gone', (_e, d) => fim(false, `a tela travou: ${d.reason}`))
  setTimeout(() => fim(false, 'demorou demais'), 120_000)
  win.webContents.once('did-finish-load', () => void (async () => {
    try {
      await dorme(4000); const texto = await js('document.body.innerText.slice(0, 120)'); confere(/Lunário/.test(texto) && !erros.length, JSON.stringify({ texto, erros }))
      await js(`[...document.querySelectorAll('button')].find(b => b.innerText === 'Começar').click()`); await dorme(500); await js(`[...document.querySelectorAll('button')].find(b => b.innerText === 'Pular').click()`); await dorme(1500)
      // o par abre a porta, recusa quem não tem a chave e a cópia do dia vai para a pasta
      await js(`location.hash = '#/ajustes/sincronizar'`); await dorme(1200); await js(`[...document.querySelectorAll('button')].find(b => b.innerText === 'Ligar ao celular').click()`); await dorme(2500)
      const par = await js(`document.querySelector('[data-testid=codigo-par]')?.innerText ?? document.querySelector('dialog')?.innerText`); confere(/^([0-9A-Z]{4}-){9}[0-9A-Z]$/.test(par) && servico, `código do par: ${par}`)
      const [desafio, resto] = await new Promise(ok => { const c = require('node:net').connect(servico.porta, '127.0.0.1'), t = []; c.on('data', d => { if (!t.length) c.write(Buffer.concat([Buffer.from([0, 0, 0, 40]), Buffer.alloc(40)])); t.push(d) }); c.on('error', () => { /* derrubado */ }); c.on('close', () => ok([t[0]?.length, t.length])) })
      confere(desafio === 16 && resto === 1, `sem a chave: ${desafio} ${resto}`)
      const pasta = await js(`window.lunarioPC.copiar('lunario-2020-01-01.json', '{}')`); confere(fs.existsSync(path.join(pasta, 'lunario-2020-01-01.json')), 'cópia na pasta'); fs.rmSync(path.join(pasta, 'lunario-2020-01-01.json'))
      // com os lembretes ligados, fechar só esconde
      await js(`window.lunarioPC.avisos([], true)`); win.close(); await dorme(300); confere(win && !win.isDestroyed() && !win.isVisible(), 'não ficou perto do relógio'); mostrar(); await js(`window.lunarioPC.avisos([], false)`); await js(`location.hash = '#/hoje'`)
      const x = await procurar({ fonte: `${fonte}boa/`, chave }); confere(x.r === 'pronta' && x.v === boa, `busca: ${JSON.stringify(x)}`)
      confere(aplicar(), 'não trocou'); await dorme(5000)
      const d = await js(`({ v: document.documentElement.dataset.versao, dentro: !!document.querySelector('.luma') })`); confere(emUso === boa && d.v === '9.0.1' && d.dentro, `depois da troca: ${JSON.stringify(d)}`)
      const y = await procurar({ fonte: `${fonte}quebrada/`, chave }); confere(y.r === 'pronta' && y.v === quebrada && aplicar(), `versão quebrada: ${JSON.stringify(y)}`)
      await dorme(31_000); confere(emUso === boa && await js(`!!document.querySelector('.luma')`), `não voltou: ${emUso}`)
      fim(true, 'tela, atualização com os dados no lugar e volta da versão que não abre')
    } catch (e) { fim(false, String(e)) }
  })())
}
