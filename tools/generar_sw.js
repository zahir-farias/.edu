/*
 * Escribe sw.js: el service worker que permite instalar el sitio y usarlo sin conexión.
 * Ejecútalo cuando agregues, quites o cambies archivos del sitio:
 *   node tools/generar_sw.js              escribe sw.js
 *   node tools/generar_sw.js --comprobar  falla si sw.js quedó atrasado
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const raiz = path.join(__dirname, '..');

const listar = (dir, filtro) => fs.readdirSync(path.join(raiz, dir), { withFileTypes: true }).flatMap((e) => {
  const ruta = dir ? dir + '/' + e.name : e.name;
  if (e.isDirectory()) return dir ? listar(ruta, filtro) : [];
  return filtro(ruta) ? [ruta] : [];
});

const archivos = [
  ...listar('', (f) => f.endsWith('.html') || f === 'manifest.webmanifest'),
  ...listar('assets/js', (f) => f.endsWith('.js')),
  ...listar('assets/css', (f) => f.endsWith('.css') && !f.endsWith('.src.css')),
  ...listar('assets/fonts', (f) => f.endsWith('.woff2')),
  ...listar('assets/img', (f) => /icono[^/]*\.(svg|png)$/.test(f)),
  'vendor/supabase.js'
].sort();

const huella = crypto.createHash('sha256');
archivos.forEach((f) => huella.update(f).update(fs.readFileSync(path.join(raiz, f))));
const plantilla = fs.readFileSync(path.join(__dirname, 'sw.plantilla.js'), 'utf8');
const salida = plantilla
  .replace('__VERSION__', huella.digest('hex').slice(0, 12))
  .replace('__ARCHIVOS__', JSON.stringify(['./', ...archivos], null, 2));

const destino = path.join(raiz, 'sw.js');
if (process.argv.includes('--comprobar')) {
  const actual = fs.existsSync(destino) ? fs.readFileSync(destino, 'utf8') : '';
  if (actual !== salida) {
    console.error('sw.js está atrasado: ejecuta node tools/generar_sw.js');
    process.exit(1);
  }
  console.log('sw.js al día (' + archivos.length + ' archivos).');
} else {
  fs.writeFileSync(destino, salida);
  console.log('sw.js: ' + archivos.length + ' archivos.');
}
