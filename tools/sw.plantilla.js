/* Generado por tools/generar_sw.js a partir de tools/sw.plantilla.js: no edites sw.js a mano. */
const CACHE = 'ea-__VERSION__';
const ARCHIVOS = __ARCHIVOS__;

// Al instalarse guarda todo el sitio (menos los PDF) para poder usarlo sin conexión.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((nombres) => Promise.all(nombres.filter((n) => n.startsWith('ea-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // La base de datos y las imágenes de otros sitios van directo a internet.
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.pdf')) return;
  e.respondWith(responder(e.request, url));
});

/* Primero internet, para no mostrar nunca una versión vieja; la copia es el respaldo. */
async function responder(peticion, url) {
  const cache = await caches.open(CACHE);
  const navegacion = peticion.mode === 'navigate';
  // Una página es la misma con cualquier «?u=…»: se guarda una sola vez.
  const clave = navegacion ? url.origin + url.pathname : peticion;
  const guardada = await cache.match(clave, { ignoreVary: true });
  // Las letras no cambian entre versiones.
  if (guardada && url.pathname.endsWith('.woff2')) return guardada;

  const red = fetch(peticion).then((res) => {
    if (res.status === 200 && res.type === 'basic' && !/no-store/.test(res.headers.get('cache-control') || '')) cache.put(clave, res.clone());
    return res;
  });
  try {
    if (!guardada) return await red;
    red.catch(() => {});
    // Las noticias pueden tardar en armarse: se espera la respuesta completa.
    if (url.pathname.startsWith('/api/')) return await red;
    // Con muy mala señal, a los 5 segundos se usa la copia.
    return await Promise.race([red, new Promise((ok) => setTimeout(() => ok(guardada), 5000))]);
  } catch (error) {
    if (guardada) return guardada;
    if (navegacion) {
      const inicio = await cache.match(new URL('index.html', self.registration.scope).href);
      if (inicio) return inicio;
    }
    return Response.error();
  }
}
