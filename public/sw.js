// Lunário: guarda todos os arquivos do app na instalação, para abrir e funcionar sem internet.
// Com rede, busca a página mais nova; os arquivos com hash no nome nunca mudam e vêm do cache.
const PAGINA = 'lunario-pagina-v1', PECAS = 'lunario-pecas', CASA = self.registration.scope
const COM_HASH = /\/assets\/.+-[\w-]{8,}\.\w+$/
const lista = async () => (await (await fetch(`${CASA}offline.json`, { cache: 'no-store' })).json()).arquivos.map(a => CASA + a)

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil((async () => {
    const pagina = await caches.open(PAGINA), pecas = await caches.open(PECAS)
    await pagina.addAll([CASA, `${CASA}luma.svg`, `${CASA}manifest.webmanifest`])
    const xs = (await lista()).filter(u => COM_HASH.test(u))
    // em grupos pequenos, para não travar a rede; se um falhar, ele entra quando for usado
    for (let i = 0; i < xs.length; i += 6) await Promise.all(xs.slice(i, i + 6).map(async u => { if (!await pecas.match(u)) await pecas.add(u).catch(() => {}) }))
  })())
})
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('lunario') && k !== PAGINA && k !== PECAS) await caches.delete(k)
  try { const usa = new Set(await lista()), c = await caches.open(PECAS); for (const r of await c.keys()) if (!usa.has(r.url)) await c.delete(r) } catch { /* sem rede: limpa na próxima */ }
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return
  if (COM_HASH.test(new URL(e.request.url).pathname)) {
    e.respondWith((async () => { const a = await caches.match(e.request, { ignoreVary: true }); if (a) return a; const r = await fetch(e.request); if (r.ok) await (await caches.open(PECAS)).put(e.request, r.clone()); return r })())
    return
  }
  e.respondWith((async () => {
    try { const r = await fetch(e.request); if (r.ok) await (await caches.open(PAGINA)).put(e.request, r.clone()); return r }
    catch { return await caches.match(e.request) ?? await caches.match(CASA) ?? Response.error() }
  })())
})
