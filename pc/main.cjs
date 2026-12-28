// Lunário para Windows: uma janela com o app inteiro dentro. Os dados ficam no perfil do usuário e sobrevivem às atualizações.
const { app, BrowserWindow, Menu, net, protocol, screen, session, shell } = require('electron')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const TESTE = (process.argv.find(a => a.startsWith('--teste-fumaca=')) ?? '').slice(15)
if (TESTE) app.setPath('userData', path.join(app.getPath('temp'), `lunario-teste-${process.pid}`))
const fim = (ok, msg) => { fs.writeFileSync(TESTE, `${ok ? 'OK' : 'FALHOU'} ${msg}`); app.exit(ok ? 0 : 1) }

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }])
const CASA = 'app://lunario/', PASTA = path.join(__dirname, 'app'), ICONE = path.join(__dirname, 'icon.png'), LUGAR = path.join(app.getPath('userData'), 'janela.json')
const ler = () => { try { return JSON.parse(fs.readFileSync(LUGAR, 'utf8')) } catch { return null } }
/** a posição guardada pode ser de um monitor que não está mais ligado */
const cabe = b => b && screen.getAllDisplays().some(({ workArea: a }) => b.x + b.width > a.x + 60 && b.x < a.x + a.width - 60 && b.y >= a.y - 20 && b.y < a.y + a.height - 60)
let win = null

function abrir() {
  const lugar = ler()
  win = new BrowserWindow({ ...(cabe(lugar) ? lugar : { width: 1080, height: 820 }), minWidth: 380, minHeight: 560, show: false, icon: ICONE, title: 'Lunário', backgroundColor: '#0f1f19', webPreferences: { contextIsolation: true, sandbox: true } })
  win.once('ready-to-show', () => win.show())
  win.on('close', () => { try { fs.writeFileSync(LUGAR, JSON.stringify(win.getNormalBounds())) } catch { /* perde só a posição da janela */ } })
  // links de fora abrem no navegador da pessoa; a janela nunca sai do app
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) void shell.openExternal(url); return { action: 'deny' } })
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(CASA)) e.preventDefault() })
  void win.loadURL(CASA)
}

if (!TESTE && !app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => { if (win?.isMinimized()) win.restore(); win?.focus() })
  app.on('window-all-closed', () => app.quit()); app.setAppUserModelId('com.lunario.app')
  void app.whenReady().then(() => {
    Menu.setApplicationMenu(null)
    protocol.handle('app', req => {
      const p = decodeURIComponent(new URL(req.url).pathname), f = path.join(PASTA, p === '/' ? 'index.html' : p)
      return f.startsWith(PASTA + path.sep) && fs.existsSync(f) ? net.fetch(pathToFileURL(f).toString()) : new Response('', { status: 404 })
    })
    // o YouTube só toca dentro de outro app quando sabe de onde vem o pedido
    session.defaultSession.webRequest.onBeforeSendHeaders({ urls: ['https://www.youtube-nocookie.com/embed/*'] }, (d, ok) => ok({ requestHeaders: { ...d.requestHeaders, Referer: 'https://github.com/mesferatus/lunario' } }))
    abrir()
    if (TESTE) testar()
  })
}
/** o Actions abre o .exe de verdade e confere se a tela carregou */
function testar() {
  const erros = []
  win.webContents.on('console-message', e => { if (e.level === 'error') erros.push(e.message) })
  win.webContents.on('render-process-gone', (_e, d) => fim(false, `a tela travou: ${d.reason}`))
  setTimeout(() => fim(false, 'demorou demais'), 60_000)
  win.webContents.once('did-finish-load', () => setTimeout(async () => {
    try { const texto = await win.webContents.executeJavaScript('document.body.innerText.slice(0, 120)'); fim(/Lunário/.test(texto) && !erros.length, JSON.stringify({ texto, erros })) } catch (e) { fim(false, String(e)) }
  }, 5000))
}
