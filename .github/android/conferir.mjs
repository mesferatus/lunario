// Conversa com o WebView do app aberto no emulador.
const [fase, qual] = process.argv.slice(2), alvos = await (await fetch('http://127.0.0.1:9222/json')).json(), ws = new WebSocket(alvos.find(a => a.type === 'page').webSocketDebuggerUrl)
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no })
let n = 0
const js = expression => new Promise(ok => { const id = ++n, f = m => { const r = JSON.parse(m.data); if (r.id === id) { ws.removeEventListener('message', f); ok(r.result?.exceptionDetails ? `ERRO ${JSON.stringify(r.result.exceptionDetails).slice(0, 300)}` : r.result?.result?.value) } }; ws.addEventListener('message', f); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })) })
const dorme = ms => new Promise(ok => setTimeout(ok, ms)), tocar = t => js(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.textContent).trim()===${JSON.stringify(t)});b?.click();return !!b})()`)
const certo = (ok, o) => { console.log(ok ? 'ok' : 'FALHOU', o); if (!ok) process.exitCode = 1 }
const guardado = `document.querySelector('[role=checkbox][aria-label="Fazer um check-up"]')?.getAttribute('aria-checked') === 'true'`
if (fase === 'pronta') {
  let v; for (let i = 0; i < 60 && v !== qual; i++) { v = await js(`localStorage.getItem('lunario:versao-pronta')`); await dorme(1000) }
  certo(v === qual, `versão ${qual} baixada e conferida`); await dorme(500); certo(await js(`!!document.querySelector('.faixa-versao')`), 'aviso na tela')
} else if (fase === 'versao') {
  const v = await js('document.documentElement.dataset.versao'); certo(v === qual, `versão em uso: ${v}`)
  await js(`location.hash='#/hoje'`); await dorme(800); certo(await js(guardado), 'os dados continuam')
} else if (fase === 'par') {
  await js(`location.hash='#/ajustes/sincronizar'`); await dorme(1500); certo(await tocar('Ligar ao computador'), 'abrir o pareamento'); await dorme(600)
  await js(`(()=>{const i=document.querySelector('dialog form input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,${JSON.stringify(qual)});i.dispatchEvent(new Event('input',{bubbles:true}))})()`); await dorme(300)
  // a Agenda, na mesma tela, também tem um botão Ligar: vale o da folha aberta
  await js(`document.querySelector('dialog form button').click()`)
  let ok = false; for (let i = 0; i < 25 && !ok; i++) { await dorme(1000); ok = await js(`/Iguais desde/.test(document.querySelector('#parte-sincronizar')?.textContent)`) }
  certo(ok, 'pareado e sincronizado'); if (!ok) console.log('na tela:', await js(`(document.querySelector('.pe')?.textContent ?? '') + ' | ' + (document.querySelector('dialog')?.textContent ?? '')`)); await js(`location.hash='#/hoje'`); await dorme(1200); certo(await js(`document.body.textContent.includes('Veio do computador')`), 'a pendência do computador chegou'); certo(await js(guardado), 'a do celular continua')
} else if (fase === 'primeira') {
  certo(await tocar('Começar'), 'boas-vindas'); await dorme(600); certo(await tocar('Pular'), 'pular os números'); await dorme(1200)
  certo(await js(`!!document.querySelector('.topo .luma')`), 'Hoje com a Luma')
  certo(await tocar('Fazer um check-up'), 'marcar uma pendência'); await dorme(1200)
} else if (fase === 'entrada') {
  let t; for (let i = 0; i < 10 && !t; i++) { await dorme(700); t = await js(`document.querySelector('dialog textarea')?.value`) }
  certo(t === 'Pilha', `texto de outro app: ${t}`); certo(await tocar('Guardar'), 'guardar como pendência'); await dorme(900)
} else if (fase === 'widget') {
  let h; for (let i = 0; i < 10 && h !== '#/treino/cardio'; i++) { await dorme(700); h = await js('location.hash') }
  certo(h === '#/treino/cardio', `o widget abre a tela: ${h}`)
  await js(`location.hash='#/apostila/ita-algebra'`); await dorme(1200); await js(`[...document.querySelectorAll('.questao-linha')][0]?.click()`); await dorme(1800)
  certo(await tocar('Ouvir a partir daqui'), 'ouvir a apostila'); await dorme(5000); console.log('voz:', await js(`document.querySelector('.faixa-voz span')?.textContent`)); certo(await js(`!!document.querySelector('.faixa-voz')`), 'a faixa da leitura'); await tocar('Fechar a leitura')
  // o emulador não tem quem fale: o que importa é a folha sair de "Abrindo" e dizer o que houve, sem derrubar o app
  await js(`location.hash='#/diario'`); await dorme(1500); certo(await tocar('Escrever falando'), 'abrir o ditado')
  let d = ''; for (let i = 0; i < 40 && (!d || /^Abrindo/.test(d)); i++) { await dorme(1000); d = await js(`document.querySelector('.folha-voz h2')?.textContent ?? ''`) }
  certo(!!d && !/^Abrindo/.test(d), `ditado respondeu: ${d}`); await js(`document.querySelector('.folha-voz .folha-pe button')?.click()`); await dorme(600)
} else {
  certo(await js(guardado), 'a pendência continua marcada depois de fechar')
  await js(`location.hash='#/topico/ita-1.1'`); await dorme(1500); await js(`[...document.querySelectorAll('[role=tab],.abas button')].find(b=>/^Anota/.test(b.textContent.trim()))?.click()`); await dorme(1500); certo((await js(`document.querySelector('.nota')?.textContent.length??0`)) > 500, 'anotação aberta sem internet do app')
  await js(`location.hash='#/treino'`); await dorme(1500); certo(await js(`document.querySelectorAll('.previa,.preparo').length`) > 0, 'treino')
}
certo(await js('document.documentElement.scrollWidth<=innerWidth'), 'nada vaza para o lado')
ws.close()
