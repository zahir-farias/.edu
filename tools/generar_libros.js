#!/usr/bin/env node
/* Genera libros/guia-<id>.pdf a partir de libro.html. Uso: node tools/generar_libros.js [id...]
   Requiere Playwright con Chromium y conexión para Tailwind y las fuentes. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const raiz = path.resolve(__dirname, '..');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf' };

const servidor = http.createServer((req, res) => {
  const ruta = path.join(raiz, decodeURIComponent(req.url.split('?')[0]));
  if (!ruta.startsWith(raiz + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(ruta, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(ruta)] || 'application/octet-stream' });
    res.end(data);
  });
});

(async () => {
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  const base = 'http://127.0.0.1:' + servidor.address().port + '/';
  const navegador = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } } : {});
  const pagina = await navegador.newPage();
  const errores = [];
  pagina.on('pageerror', (e) => errores.push(e.message));

  let ids = process.argv.slice(2);
  if (!ids.length) {
    await pagina.goto(base + 'libro.html?u=unam');
    ids = await pagina.evaluate(() => window.EA.universidades.map((u) => u.id));
  }
  fs.mkdirSync(path.join(raiz, 'libros'), { recursive: true });
  for (const id of ids) {
    await pagina.goto(base + 'libro.html?u=' + id, { waitUntil: 'networkidle' });
    await pagina.waitForSelector('body[data-listo]');
    await pagina.emulateMedia({ media: 'print', colorScheme: 'light' });
    await pagina.evaluate(async () => { document.documentElement.classList.remove('dark'); await document.fonts.ready; });
    const destino = path.join(raiz, 'libros', 'guia-' + id + '.pdf');
    await pagina.pdf({
      path: destino, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;font-size:8px;color:#666;text-align:center">EstudiandoAndo · guía independiente, no oficial · <span class="pageNumber"></span> / <span class="totalPages"></span></div>'
    });
    await pagina.emulateMedia({ media: null });
    console.log(id, (fs.statSync(destino).size / 1024).toFixed(0) + ' KB');
  }
  if (errores.length) { console.error(errores); process.exitCode = 1; }
  await navegador.close();
  servidor.close();
})();
