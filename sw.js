/* Generado por tools/generar_sw.js a partir de tools/sw.plantilla.js: no edites sw.js a mano. */
const CACHE = 'ea-638cded524fa';
const ARCHIVOS = [
  "./",
  "404.html",
  "aprendizaje.html",
  "assets/css/chat.css",
  "assets/css/ea.css",
  "assets/css/fuentes.css",
  "assets/css/libro.css",
  "assets/css/noticias.css",
  "assets/css/tw.css",
  "assets/fonts/caveat-latin-ext.woff2",
  "assets/fonts/caveat-latin.woff2",
  "assets/fonts/cormorant-italic-latin-ext.woff2",
  "assets/fonts/cormorant-italic-latin.woff2",
  "assets/fonts/cormorant-latin-ext.woff2",
  "assets/fonts/cormorant-latin.woff2",
  "assets/fonts/homemade-latin.woff2",
  "assets/fonts/iconos.woff2",
  "assets/fonts/inter-latin-ext.woff2",
  "assets/fonts/inter-latin.woff2",
  "assets/fonts/marca-300.woff2",
  "assets/fonts/marca-800.woff2",
  "assets/img/icono-180.png",
  "assets/img/icono-192.png",
  "assets/img/icono-512.png",
  "assets/img/icono-mascara-512.png",
  "assets/img/icono.svg",
  "assets/js/apuntes.js",
  "assets/js/banco/blandas.js",
  "assets/js/banco/ciencias.js",
  "assets/js/banco/extra.js",
  "assets/js/banco/historia.js",
  "assets/js/banco/humanidades.js",
  "assets/js/banco/ingles.js",
  "assets/js/banco/lecturas.js",
  "assets/js/banco/profesionales.js",
  "assets/js/banco/profesionales2.js",
  "assets/js/banco/uv.js",
  "assets/js/banco/verbal.js",
  "assets/js/biblioteca.js",
  "assets/js/chat-datos.js",
  "assets/js/chat.js",
  "assets/js/config.js",
  "assets/js/core.js",
  "assets/js/cuenta.js",
  "assets/js/db.js",
  "assets/js/examen.js",
  "assets/js/figuras.js",
  "assets/js/gen/abstracto.js",
  "assets/js/gen/ciencias.js",
  "assets/js/gen/mapas.js",
  "assets/js/gen/matematicas.js",
  "assets/js/inicio.js",
  "assets/js/layout.js",
  "assets/js/libro.js",
  "assets/js/libro/apuntes_temas.js",
  "assets/js/libro/examen.js",
  "assets/js/libro/fondo.js",
  "assets/js/libro/fondo_ciencias.js",
  "assets/js/libro/fondo_examen.js",
  "assets/js/libro/fondo_habilidades.js",
  "assets/js/libro/fondo_mate.js",
  "assets/js/libro/fondo_sociales.js",
  "assets/js/libro/mas_ciencias.js",
  "assets/js/libro/mas_humanidades.js",
  "assets/js/libro/mas_mate.js",
  "assets/js/libro/mas_sociales.js",
  "assets/js/libro/temarios.js",
  "assets/js/libro/teoria_ciencias.js",
  "assets/js/libro/teoria_habilidades.js",
  "assets/js/libro/teoria_mate.js",
  "assets/js/libro/teoria_sociales.js",
  "assets/js/libro3d.js",
  "assets/js/mapas.js",
  "assets/js/noticias.js",
  "assets/js/perfil.js",
  "assets/js/simulador.js",
  "assets/js/simuladores.js",
  "assets/js/tema.js",
  "assets/js/universidades.js",
  "biblioteca.html",
  "comunidad.html",
  "cuenta.html",
  "index.html",
  "libro.html",
  "manifest.webmanifest",
  "noticias.html",
  "simulador-chapingo.html",
  "simulador-uam-exacto.html",
  "simulador-uv.html",
  "simulador.html",
  "vendor/supabase.js"
];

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
