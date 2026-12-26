#!/usr/bin/env node
/* Pruebas del algoritmo de noticias sin conexión. Uso: node tools/probar_noticias.js */
'use strict';
const assert = require('assert');
const { leerRss, procesar, extraerImagen, sitioPublico, FUENTES } = require('../api/noticias.js');

const AHORA = Date.parse('2026-07-05T00:00:00Z');
const item = (titulo, dias, fuente, sitio) =>
  '<item><title>' + titulo + ' - ' + fuente + '</title><link>https://news.google.com/rss/articles/x' + Math.abs(dias) + '</link>' +
  '<pubDate>' + new Date(AHORA - dias * 864e5).toUTCString() + '</pubDate><source url="' + sitio + '">' + fuente + '</source></item>';

const xml = '<rss><channel>' + [
  item('UNAM publica resultados del concurso de selección', 3, 'Medio A', 'https://medio-a.mx'),
  item('Resultados del concurso de selección UNAM publicados', 2, 'Medio B', 'https://medio-b.mx'),
  item('Convocatoria UNAM 2027: fechas de registro &quot;en línea&quot;', 40, 'DGAE', 'https://www.dgae.unam.mx'),
  item('Pumas UNAM presenta convocatoria de visorías', 1, 'Deportes', 'https://deportes.mx'),
  item('Convocatoria UNAM del año pasado', 400, 'Medio A', 'https://medio-a.mx'),
  item('BUAP abre convocatoria de admisión', 1, 'Medio A', 'https://medio-a.mx'),
  item('UNAM inaugura exposición de arte', 1, 'Medio A', 'https://medio-a.mx'),
  item('UNAM admisión: lo que viene para aspirantes &#8230;', 10, 'Falso', 'https://unam.mx.ejemplo.com')
].join('') + '</channel></rss>';

const items = leerRss(xml);
assert.strictEqual(items.length, 8);
assert.strictEqual(items[0].titulo, 'UNAM publica resultados del concurso de selección');
const n = procesar('unam', items, AHORA);
const titulos = n.map((x) => x.titulo);
assert.strictEqual(n.length, 3, titulos.join(' | '));
assert.deepStrictEqual(n.map((x) => x.categoria), ['resultados', 'admision', 'convocatoria']);
assert.ok(n[0].fecha > n[1].fecha && n[1].fecha > n[2].fecha, 'lo más reciente va primero');
assert.strictEqual(n[0].fuente, 'Medio B', 'de dos notas iguales queda la más reciente');
assert.strictEqual(n[2].oficial, true);
assert.strictEqual(n[1].oficial, false, 'un dominio parecido no es oficial');
assert.ok(n[2].titulo.includes('"en línea"'));
assert.deepStrictEqual(procesar('unam', [{ titulo: 'UNAM convocatoria', url: 'javascript:alert(1)', fecha: new Date(AHORA), sitio: '' }], AHORA), []);
assert.deepStrictEqual(procesar('unam', [{ titulo: 'Resultados UNAM', url: 'https://a.mx', fuente: 'facebook.com', fecha: new Date(AHORA), sitio: '' }], AHORA), [], 'sin redes sociales');
assert.strictEqual(Object.keys(FUENTES).length, 14);
// Imagen de portada del sitio de origen
const base = new URL('https://www.unam.mx/');
assert.strictEqual(extraerImagen('<meta property="og:image" content="/foto.jpg?a=1&amp;b=2">', base), 'https://www.unam.mx/foto.jpg?a=1&b=2');
assert.strictEqual(extraerImagen("<meta name='twitter:image' content='http://cdn.ejemplo.mx/x.png'>", base), 'https://cdn.ejemplo.mx/x.png');
assert.strictEqual(extraerImagen('<link rel="apple-touch-icon" href="icono.png">', base), 'https://www.unam.mx/icono.png');
assert.strictEqual(extraerImagen('<meta property="og:image" content="javascript:alert(1)">', base), '');
assert.strictEqual(extraerImagen('<meta property="og:image" content="https://127.0.0.1/x.png">', base), '');
assert.strictEqual(extraerImagen('<title>sin imagen</title>', base), '');
['http://localhost/', 'http://10.0.0.1/', 'http://[::1]/', 'http://intranet/', 'https://algo.internal/', 'ftp://unam.mx/', 'https://unam.mx:8080/', 'http://2130706433/'].forEach((u) => assert.strictEqual(sitioPublico(u), null, u));
assert.ok(sitioPublico('https://www.gaceta.unam.mx'));
assert.strictEqual(n[2].sitio, 'https://www.dgae.unam.mx');
console.log('Noticias: todas las pruebas pasaron.');
