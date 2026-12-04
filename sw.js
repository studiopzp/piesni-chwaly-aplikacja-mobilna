/* Service Worker – "Pieśni Chwały"
   Po dodaniu pieśni / zmianie plików ZWIĘKSZ numer wersji poniżej (v1 -> v2),
   aby telefony pobrały świeże dane. */
const VERSION = 'piesni-chwaly-v11';
const OFFLINE = 'piesni-chwaly-offline'; // zapis „cały śpiewnik offline” z Ustawień (nie jest kasowany przy aktualizacji)

// pliki aplikacji (ścieżki względne – działa pod /piesni-chwaly/)
const CORE = ['./', 'index.html', 'piosenki.js', 'manifest.json', 'icon.svg'];

// zasoby zewnętrzne (Tailwind CDN + czcionki) – zapisywane do pracy offline
const EXTERNAL = [
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Merriweather:ital,wght@0,400;0,700;0,900;1,400&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all([
      ...CORE.map(u => c.add(u).catch(() => {})),
      ...EXTERNAL.map(u => c.add(new Request(u, { mode: 'no-cors' })).catch(() => {}))
    ]);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION && k !== OFFLINE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (/\/(audio|pdf)\//.test(u.pathname)) e.respondWith(media(e));
    else e.respondWith(networkFirst(r));
  } else {
    e.respondWith(staleWhileRevalidate(r));
  }
});

// pliki aplikacji: najpierw sieć (świeże dane), bez sieci – pamięć podręczna
async function networkFirst(r) {
  const c = await caches.open(VERSION);
  try {
    const res = await fetch(r);
    if (res.ok) c.put(r, res.clone());
    return res;
  } catch (err) {
    return (await caches.match(r, { ignoreSearch: true })) || (await caches.match('index.html')) || Response.error();
  }
}

// zasoby zewnętrzne: z pamięci podręcznej, odświeżane w tle
async function staleWhileRevalidate(r) {
  const c = await caches.open(VERSION);
  const hit = await caches.match(r);
  const net = fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') c.put(r, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}

// MP3 i PDF: zapis przy pierwszym użyciu + obsługa zapytań Range (wymagane przez Safari)
async function media(e) {
  const r = e.request, c = await caches.open(VERSION), url = r.url;
  const hit = await caches.match(url);
  if (!hit) {
    const full = fetch(url).then(res => { if (res.ok) c.put(url, res.clone()); return res; });
    if (!r.headers.has('range')) return full.catch(() => Response.error());
    e.waitUntil(full.catch(() => {}));
    return fetch(r).catch(() => Response.error());
  }
  const range = r.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer(), len = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let s = m[1] ? +m[1] : 0, en = m[2] ? Math.min(+m[2], len - 1) : len - 1;
  if (!m[1] && m[2]) { s = Math.max(0, len - +m[2]); en = len - 1; }
  return new Response(buf.slice(s, en + 1), {
    status: 206,
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${s}-${en}/${len}`,
      'Content-Length': String(en - s + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}
