// Bump the cache version when shipping changes to the offline snapshot.
const CACHE = 'matzpen-offline-v1';
const PAGES = ['/', '/sources', '/rosh-chodesh', '/chol-hamoed', '/yom-tov',
  '/barech-aleinu', '/birkat-hamazon', '/contact', '/privacy'];
const ASSET = /^\/(?:_next\/static\/|fonts\/|icon\.svg$)/;

async function save(cache, path) {
  const response = await fetch(path, { cache: 'reload' });
  if (!response.ok) throw new Error('Offline resource unavailable: ' + path);
  await cache.put(path, response.clone());
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const pages = await Promise.all(PAGES.map(async path => (await save(cache, path)).text()));
    const assets = new Set(['/icon.svg']);
    for (const page of pages) {
      for (const [, path] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
        if (ASSET.test(path)) assets.add(path);
      }
    }
    await Promise.all([...assets].map(async path => {
      const response = await save(cache, path);
      if (!path.endsWith('.css')) return;
      const css = await response.text();
      const fonts = new Set();
      for (const [, url] of css.matchAll(/url\(\s*['"]?([^'")\s]+)/g)) {
        const asset = new URL(url, self.location.origin + path);
        if (asset.origin === self.location.origin && ASSET.test(asset.pathname)) fonts.add(asset.pathname);
      }
      await Promise.all([...fonts].map(font => save(cache, font)));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('matzpen-offline-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && PAGES.includes(url.pathname)) {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(CACHE);
        return (await cache.match(url.pathname)) || Response.error();
      }
    })());
  } else if (ASSET.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(url.pathname)) || fetch(request);
    })());
  }
});
