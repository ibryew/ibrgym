/*
 * Lets the app open without a connection. Keeps only public files of the app itself, never records, photos or anything from the server.
 * A page and its script are stored together: a new version is used only once all of its files have arrived.
 * To switch it off for everybody, publish a file with nothing but the "off switch" from docs/runbook.md.
 */
const SHELL = 'ibrgym-app', PICTURES = 'ibrgym-pictures', HOME = new URL('./', self.location).href
const ALSO = ['icon.svg', 'icon-192.png', 'manifest.webmanifest'].map(f => HOME + f)
const RARE = /-(math|symbols|vietnamese|cyrillic-ext)-/
const assetsOf = html => [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map(m => HOME + m[1])
const good = r => { if (!r.ok || r.redirected) throw new Error(`${r.status} ${r.url}`); return r }

/** Fetches the current page with everything it needs. Fails as a whole, and then the stored version stays. */
async function update() {
  const c = await caches.open(SHELL), before = await c.match(HOME)
  const page = good(await fetch(HOME, { cache: 'no-cache' })), html = await page.clone().text(), files = assetsOf(html)
  // Some other page, for example the sign-in page of a public Wi-Fi.
  if (!html.includes('id="root"') || !files.length) throw new Error('not the app')
  const take = async url => { let r = await c.match(url); if (!r) { r = good(await fetch(url)); if (/\.(js|css)$/.test(url) && !/javascript|css/.test(r.headers.get('content-type') ?? '')) throw new Error('not the app'); await c.put(url, r.clone()) } return r }
  const keep = new Set([HOME, ...ALSO, ...files])
  await Promise.all(files.map(async url => {
    const r = await take(url)
    if (!url.endsWith('.css')) return
    const fonts = [...(await r.text()).matchAll(/url\(["']?\.\/([^"')]+\.woff2)/g)].map(m => new URL(m[1], url).href).filter(f => !RARE.test(f))
    await Promise.all(fonts.map(f => { keep.add(f); return take(f) }))
  }))
  await Promise.all(ALSO.map(async f => { const r = await fetch(f, { cache: 'no-cache' }).catch(() => null); if (r?.ok) await c.put(f, r) }))
  await c.put(HOME, page.clone())
  // The version before this one may still be on the screen, so its files go away one update later.
  const old = before ? assetsOf(await before.text()) : []
  if (old.every(f => files.includes(f))) for (const k of await c.keys()) if (!keep.has(k.url)) await c.delete(k)
  return page
}
async function open(e) {
  const stored = () => caches.open(SHELL).then(c => c.match(HOME)), fresh = update()
  e.waitUntil(fresh.catch(() => {}))
  const page = await Promise.race([fresh.catch(() => null), new Promise(r => setTimeout(r, 3000))]) ?? await stored()
  return page ?? fetch(e.request)
}
async function asset(request) { return await (await caches.open(SHELL)).match(request.url) ?? fetch(request) }
/** Pictures seen once are there without a connection too. Their names do not change with the content, so they are refreshed on the way. */
async function picture(e) {
  const c = await caches.open(PICTURES), had = await c.match(e.request.url)
  const fresh = fetch(e.request).then(async r => { if (r.ok) await c.put(e.request.url, r.clone()); return r })
  if (!had) return fresh
  e.waitUntil(fresh.catch(() => {})); return had
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(update()) })
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || !u.href.startsWith(HOME)) return
  const path = u.href.slice(HOME.length).split(/[?#]/)[0]
  if (e.request.mode === 'navigate') { if (path === '' || path === 'index.html') e.respondWith(open(e)) }
  else if (path.startsWith('assets/') || ALSO.includes(HOME + path)) e.respondWith(asset(e.request))
  else if (/^(moves|clips)\/[\w-]+\.webp$/.test(path)) e.respondWith(picture(e))
})
