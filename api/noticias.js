/*
 * Noticias de admisión por universidad (función serverless de Vercel).
 * GET /api/noticias?u=unam,ipn
 * Lee el RSS de Google News, se queda solo con lo que trata de admisión de esa
 * institución, quita duplicados y ordena por fecha (lo más reciente primero).
 */
'use strict';

const DIAS_MAXIMOS = 180;

// consulta: lo que se busca. nombra: el titular debe mencionar a la institución.
const FUENTES = {
  uv: { consulta: '"Universidad Veracruzana"', nombra: /universidad veracruzana|\buv\b/, dominios: ['uv.mx'] },
  unam: { consulta: 'UNAM', nombra: /\bunam\b|universidad nacional autonoma de mexico/, dominios: ['unam.mx'] },
  ipn: { consulta: '(IPN OR "Instituto Politécnico Nacional")', nombra: /\bipn\b|politecnico/, dominios: ['ipn.mx'] },
  uam: { consulta: '("UAM" OR "Universidad Autónoma Metropolitana")', nombra: /\buam\b|autonoma metropolitana/, dominios: ['uam.mx'] },
  buap: { consulta: 'BUAP', nombra: /\bbuap\b|autonoma de puebla/, dominios: ['buap.mx'] },
  udg: { consulta: '("UdeG" OR "Universidad de Guadalajara")', nombra: /\budeg\b|\budg\b|universidad de guadalajara/, dominios: ['udg.mx'] },
  chapingo: { consulta: 'Chapingo', nombra: /chapingo|\buach\b/, dominios: ['chapingo.mx'] },
  upn: { consulta: '"Universidad Pedagógica Nacional"', nombra: /\bupn\b|pedagogica nacional/, dominios: ['upn.mx', 'upnmx.mx'] },
  uanl: { consulta: 'UANL', nombra: /\buanl\b|autonoma de nuevo leon/, dominios: ['uanl.mx'] },
  uaemex: { consulta: '("UAEMéx" OR "Universidad Autónoma del Estado de México")', nombra: /\buaem(ex)?\b|autonoma del estado de mexico/, dominios: ['uaemex.mx'] },
  uaeh: { consulta: '(UAEH OR "Universidad Autónoma del Estado de Hidalgo")', nombra: /\buaeh\b|autonoma del estado de hidalgo/, dominios: ['uaeh.edu.mx'] },
  tecnm: { consulta: '("TecNM" OR "Tecnológico Nacional de México")', nombra: /\btecnm\b|tecnologico nacional|instituto tecnologico/, dominios: ['tecnm.mx'] },
  normales: { consulta: '"Escuela Normal"', nombra: /\bnormal(es)?\b|normalista/, dominios: ['sep.gob.mx'] },
  exani: { consulta: '("EXANI-II" OR Ceneval)', nombra: /exani|ceneval/, dominios: ['ceneval.edu.mx'] }
};

const ADMISION = '(admisión OR convocatoria OR "examen de ingreso" OR aspirantes OR "nuevo ingreso")';

// Orden importa: la primera categoría que coincide gana.
const CATEGORIAS = [
  ['resultados', /resultado|aceptados|lista de admitidos|asignad/],
  ['convocatoria', /convocatoria|concurso de (seleccion|ingreso)/],
  ['fechas', /fecha|registro|inscripcion|preinscripcion|ficha|calendario|cuando|examen de (ingreso|admision|seleccion)/],
  ['becas', /\bbecas?\b/],
  ['admision', /admision|ingreso|aspirantes|exani|examen|oferta educativa|licenciatura|carreras|pase (directo|reglamentado)/]
];

// Temas que mencionan a la universidad pero no le sirven a un aspirante.
const RUIDO = /futbol|liga mx|pumas|burros blancos|aguilas blancas|tigres uanl|apertura 20\d\d|clausura 20\d\d|fichaje|accidente|asesin|detenid|homicidio|horoscopo/;

// Publicaciones en redes sociales: no son una fuente confiable de fechas ni requisitos.
const REDES = /facebook|instagram|tiktok|youtube|^x\.com$|twitter/i;

const normaliza = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function entidades(s) {
  const tabla = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return String(s || '')
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') {
        const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
      }
      return Object.prototype.hasOwnProperty.call(tabla, e.toLowerCase()) ? tabla[e.toLowerCase()] : m;
    })
    .trim();
}

const etiqueta = (bloque, nombre) => {
  const m = bloque.match(new RegExp('<' + nombre + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + nombre + '>'));
  return m ? entidades(m[1]) : '';
};

function leerRss(xml) {
  return (String(xml).match(/<item>[\s\S]*?<\/item>/g) || []).map((bloque) => {
    const fuente = etiqueta(bloque, 'source');
    let titulo = etiqueta(bloque, 'title');
    if (fuente && titulo.endsWith(' - ' + fuente)) titulo = titulo.slice(0, -(fuente.length + 3)).trim();
    const sitio = bloque.match(/<source[^>]*\surl="([^"]+)"/);
    return { titulo, fuente, sitio: sitio ? entidades(sitio[1]) : '', url: etiqueta(bloque, 'link'), fecha: new Date(etiqueta(bloque, 'pubDate')) };
  });
}

const VACIAS = new Set('de del la el los las en para por con una uno que como este esta sus the y o a al se su'.split(' '));
const palabras = (t) => new Set(normaliza(t).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !VACIAS.has(w)));

// Dos titulares son la misma nota si comparten la mayor parte de sus palabras.
function parecidos(a, b) {
  let comunes = 0;
  a.forEach((w) => { if (b.has(w)) comunes++; });
  return comunes / (a.size + b.size - comunes || 1) >= 0.6;
}

function esOficial(sitio, dominios) {
  try {
    const host = new URL(sitio).hostname.toLowerCase();
    return dominios.some((d) => host === d || host.endsWith('.' + d));
  } catch (e) {
    return false;
  }
}

// ---------- Imagen de portada del sitio de donde viene cada nota ----------
const PORTADAS = new Map(); // origen → { url, hasta }

// Solo nombres públicos: nada de direcciones IP, puertos raros ni redes internas.
function sitioPublico(u) {
  try {
    const x = new URL(u);
    const h = x.hostname.toLowerCase();
    if (!/^https?:$/.test(x.protocol) || x.port || x.username || x.password) return null;
    if (!h.includes('.') || h.includes(':') || /^[\d.]+$/.test(h) || /\.(local|localhost|internal|lan|home|corp|arpa)\.?$/.test(h)) return null;
    return x;
  } catch (e) {
    return null;
  }
}

function extraerImagen(html, base) {
  const etiquetas = String(html).match(/<(meta|link)\b[^>]*>/gi) || [];
  const atributo = (t, n) => {
    const m = t.match(new RegExp('\\s' + n + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i'));
    return m ? entidades(m[1] || m[2] || m[3] || '') : '';
  };
  const busca = (nombre, clave, valor) => {
    const t = etiquetas.find((x) => (atributo(x, 'property') || atributo(x, 'name') || atributo(x, 'rel')).toLowerCase() === nombre);
    return t ? atributo(t, valor) : '';
  };
  const candidata = busca('og:image', 'property', 'content') || busca('og:image:secure_url', 'property', 'content') ||
    busca('twitter:image', 'name', 'content') || busca('apple-touch-icon', 'rel', 'href');
  if (!candidata) return '';
  try {
    const url = new URL(candidata, base);
    if (url.protocol === 'http:') url.protocol = 'https:';
    return url.protocol === 'https:' && sitioPublico(url.href) && url.href.length < 600 ? url.href : '';
  } catch (e) {
    return '';
  }
}

async function leerPortada(origen, senal) {
  let actual = sitioPublico(origen);
  for (let salto = 0; actual && salto < 4; salto++) {
    const res = await fetch(actual.href, { redirect: 'manual', signal: senal, headers: { 'User-Agent': 'EstudiandoAndo-noticias/1.0', Accept: 'text/html' } });
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      actual = sitioPublico(new URL(res.headers.get('location'), actual).href);
      continue;
    }
    if (!res.ok || !/text\/html/i.test(res.headers.get('content-type') || '') || !res.body) return '';
    // La portada puede pesar mucho; las etiquetas que importan van al principio.
    let html = '';
    const texto = new TextDecoder();
    for await (const trozo of res.body) {
      html += texto.decode(trozo, { stream: true });
      if (html.length > 250000 || /<\/head>/i.test(html)) break;
    }
    return extraerImagen(html, actual);
  }
  return '';
}

async function portada(origen) {
  const guardada = PORTADAS.get(origen);
  if (guardada && guardada.hasta > Date.now()) return guardada.url;
  let url = '';
  try {
    url = await leerPortada(origen, AbortSignal.timeout(2200));
  } catch (e) {
    url = '';
  }
  if (PORTADAS.size > 300) PORTADAS.clear();
  PORTADAS.set(origen, { url, hasta: Date.now() + (url ? 6 * 36e5 : 36e5) });
  return url;
}

async function ponerImagenes(noticias) {
  const sitios = Array.from(new Set(noticias.map((n) => n.sitio).filter((s) => sitioPublico(s)))).slice(0, 24);
  const imagenes = new Map(await Promise.all(sitios.map(async (s) => [s, await portada(s)])));
  noticias.forEach((n) => {
    n.imagen = imagenes.get(n.sitio) || '';
    const x = sitioPublico(n.sitio);
    n.sitio = x ? x.hostname.replace(/^www\./, '') : '';
  });
}

function procesar(uni, items, ahora) {
  const f = FUENTES[uni];
  const limite = ahora - DIAS_MAXIMOS * 864e5;
  const validas = [];
  items.forEach((it) => {
    const t = it.fecha && it.fecha.getTime();
    if (!it.titulo || !/^https?:\/\//i.test(it.url) || !t || t < limite || t > ahora + 864e5) return;
    const texto = normaliza(it.titulo);
    if (!f.nombra.test(texto) || RUIDO.test(texto) || REDES.test(it.fuente || '')) return;
    const cat = CATEGORIAS.find(([, re]) => re.test(texto));
    if (!cat) return;
    validas.push({ uni, sitio: it.sitio, titulo: it.titulo, url: it.url, fuente: it.fuente || 'Medio sin nombre', fecha: it.fecha.toISOString(), categoria: cat[0], oficial: esOficial(it.sitio, f.dominios) });
  });

  // Lo oficial primero al elegir qué copia de una nota se conserva; después, lo más reciente.
  validas.sort((a, b) => b.oficial - a.oficial || b.fecha.localeCompare(a.fecha));
  const unicas = [];
  validas.forEach((n) => {
    const p = palabras(n.titulo);
    if (!unicas.some((u) => parecidos(p, u.p))) unicas.push({ n, p });
  });
  return unicas.map((u) => u.n).sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 25);
}

async function descargar(uni) {
  const q = FUENTES[uni].consulta + ' ' + ADMISION + ' when:' + DIAS_MAXIMOS + 'd';
  const url = 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=es-419&gl=MX&ceid=MX:es-419';
  const res = await fetch(url, { signal: AbortSignal.timeout(7000), headers: { 'User-Agent': 'EstudiandoAndo-noticias/1.0' } });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return leerRss(await res.text());
}

async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    return res.end();
  }
  const pedido = new URL(req.url, 'http://local').searchParams.get('u') || '';
  const ids = Array.from(new Set(pedido.split(',').filter((id) => Object.prototype.hasOwnProperty.call(FUENTES, id))));
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (!ids.length) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: 'Indica al menos una universidad en ?u=', validas: Object.keys(FUENTES) }));
  }

  const ahora = Date.now();
  const resultados = await Promise.allSettled(ids.map(async (id) => procesar(id, await descargar(id), ahora)));
  const noticias = [];
  const errores = [];
  resultados.forEach((r, i) => {
    if (r.status === 'fulfilled') noticias.push(...r.value);
    else errores.push(ids[i]);
  });
  noticias.sort((a, b) => b.fecha.localeCompare(a.fecha));
  await ponerImagenes(noticias);

  if (errores.length === ids.length) {
    res.statusCode = 502;
    res.setHeader('Cache-Control', 'no-store');
  } else {
    // La CDN sirve la copia 30 min y la renueva en segundo plano.
    res.setHeader('Cache-Control', errores.length ? 's-maxage=120' : 's-maxage=1800, stale-while-revalidate=43200');
  }
  res.end(JSON.stringify({ actualizado: new Date(ahora).toISOString(), noticias, errores }));
}

module.exports = handler;
module.exports.FUENTES = FUENTES;
module.exports.leerRss = leerRss;
module.exports.procesar = procesar;
module.exports.extraerImagen = extraerImagen;
module.exports.sitioPublico = sitioPublico;
