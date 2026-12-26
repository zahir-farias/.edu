/* Noticias de las universidades que el alumno eligió seguir. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const PREF = 'ea_noticias_u';
  const CACHE = 'ea_noticias_v1';
  const VISTA = 'ea_noticias_visto';
  const GUARDADAS = 'ea_noticias_guardadas';
  const LEIDAS = 'ea_noticias_leidas';

  const CATEGORIAS = { todo: 'Todos los temas', convocatoria: 'Convocatorias', fechas: 'Registro y fechas', resultados: 'Resultados', becas: 'Becas', admision: 'Admisión' };
  const API = (window.EA_CONFIG && window.EA_CONFIG.noticiasApi) ||
    (location.hostname.endsWith('github.io') ? 'https://edu-flame-five.vercel.app/api/noticias' : 'api/noticias');

  const $ = (id) => document.getElementById(id);
  const validas = (ids) => (Array.isArray(ids) ? ids.filter((id) => EA.universidad(id)) : []);
  const lista = (clave) => { const v = EA.store.get(clave, []); return Array.isArray(v) ? v : []; };
  let seguidas = validas(EA.store.get(PREF, []));
  let guardadas = lista(GUARDADAS).filter((n) => n && EA.universidad(n.uni));
  const leidas = new Set(lista(LEIDAS));
  let datos = null;
  let categoria = 'todo';
  let pestana = 'todas';
  let estado = 'cargando';
  let turno = 0;
  const visitaAnterior = EA.store.get(VISTA, '');

  const hace = (iso) => {
    const min = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (min < 60) return 'hace ' + Math.max(1, min) + ' min';
    if (min < 1440) return 'hace ' + Math.round(min / 60) + ' h';
    const d = Math.round(min / 1440);
    if (d < 7) return 'hace ' + d + (d === 1 ? ' día' : ' días');
    return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const enlace = (url) => (/^https?:\/\//i.test(url) ? url : '#');
  const esNueva = (n) => !!visitaAnterior && n.fecha > visitaAnterior && !leidas.has(n.url);
  const todas = () => ((datos && datos.noticias) || []).filter((n) => seguidas.includes(n.uni) && EA.universidad(n.uni));

  function chips() {
    $('universidades').innerHTML = EA.universidades.map((u) => {
      const on = seguidas.includes(u.id);
      return `<button type="button" class="ea-btn ea-btn-sm ${on ? '' : 'ea-btn-ghost'}" aria-pressed="${on}" data-u="${u.id}">${esc(u.sigla)}</button>`;
    }).join('');
    $('elegir-t').textContent = seguidas.length ? 'Mis universidades (' + seguidas.length + ') · cambiar' : 'Elegir mis universidades';
  }

  // Una tarjeta por universidad seguida: lo último, cuántas nuevas y su sitio oficial.
  function resumen() {
    const notas = todas();
    $('resumen').innerHTML = seguidas.map((id) => {
      const u = EA.universidad(id);
      const suyas = notas.filter((n) => n.uni === id);
      const nuevas = suyas.filter(esNueva).length;
      const ultima = suyas[0];
      const sinDatos = estado === 'cargando' && !datos ? 'Buscando…' : 'Sin noticias recientes.';
      return `<article class="ea-card n-uni" style="--c:${u.color}">
        <h2><b>${esc(u.sigla)}</b>${nuevas ? `<span class="ea-chip" style="color:var(--ea-accent)">${nuevas} ${nuevas === 1 ? 'nueva' : 'nuevas'}</span>` : ''}</h2>
        ${ultima ? `<a class="ultimo" href="${esc(enlace(ultima.url))}" data-leer="${esc(ultima.url)}" target="_blank" rel="noopener noreferrer">${esc(ultima.titulo)}</a><p class="text-xs ea-muted">${esc(hace(ultima.fecha))} · ${esc(ultima.fuente)}</p>` : `<p class="text-sm ea-muted">${sinDatos}</p>`}
        <div class="pie">
          ${suyas.length > 1 ? `<button type="button" data-p="${id}">Ver ${suyas.length} notas</button>` : ''}
          <a href="${esc(u.fuente[1])}" target="_blank" rel="noopener noreferrer">Sitio oficial</a>
        </div>
      </article>`;
    }).join('');
  }

  function pestanas() {
    const notas = todas();
    const opciones = [['todas', 'Todas', notas.length]]
      .concat(seguidas.length > 1 ? seguidas.map((id) => [id, EA.universidad(id).sigla, notas.filter((n) => n.uni === id).length]) : [])
      .concat([['guardadas', 'Guardadas', guardadas.length]]);
    if (!opciones.some((o) => o[0] === pestana)) pestana = 'todas';
    $('pestanas').innerHTML = opciones.map(([k, t, n]) => `<button type="button" class="ea-btn ea-btn-sm ${k === pestana ? '' : 'ea-btn-ghost'}" aria-pressed="${k === pestana}" data-p="${k}">${esc(t)} · ${n}</button>`).join('');
    $('filtros').innerHTML = Object.entries(CATEGORIAS).map(([k, t]) => `<button type="button" class="ea-btn ea-btn-sm ${k === categoria ? '' : 'ea-btn-ghost'}" aria-pressed="${k === categoria}" data-c="${k}">${t}</button>`).join('');
  }

  // Chincheta o cinta: depende de la dirección de la nota, así cada una conserva la suya.
  const semilla = (t) => Array.from(String(t)).reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const chincheta = '<svg class="n-chincheta" viewBox="0 0 28 32" aria-hidden="true"><ellipse cx="17" cy="27" rx="8" ry="3" fill="rgba(8,21,56,.28)"/><path d="M13 17l2 12" stroke="#8b95ad" stroke-width="2" stroke-linecap="round"/><circle cx="13" cy="12" r="10" fill="currentColor"/><circle cx="10" cy="9" r="3.2" fill="#fff" opacity=".65"/></svg>';
  const sello = (u) => `<span class="n-sello" style="--c:${u.color}">${esc(u.sigla)}</span>`;

  function tarjeta(n, destacada) {
    const u = EA.universidad(n.uni);
    const f = new Date(n.fecha);
    const guardada = guardadas.some((g) => g.url === n.url);
    const r = semilla(n.url);
    const giro = (((r % 9) - 4) * (destacada ? 0.15 : 0.45)).toFixed(2);
    const conCinta = r % 2 === 0;
    const imagen = /^https:\/\//i.test(n.imagen || '') ? n.imagen : '';
    return `<li class="n-nota ${destacada ? 'destacada' : ''} ${conCinta ? 'con-cinta' : 'con-chincheta'} ${leidas.has(n.url) ? 'leida' : ''}" style="--c:${u.color};--giro:${giro}deg;--pin:${['#e0455e', '#f5b800', '#2f6fed', '#1f9d62'][r % 4]}">
      ${conCinta ? '' : chincheta}
      <figure class="n-foto">
        ${sello(u)}
        ${imagen ? `<img src="${esc(imagen)}" alt="Imagen del sitio ${esc(n.sitio || n.fuente)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}
        <figcaption>${esc(n.sitio || n.fuente)}</figcaption>
        <span class="n-fecha" aria-hidden="true"><b>${f.getDate()}</b>${f.toLocaleDateString('es-MX', { month: 'short' }).replace('.', '')}</span>
      </figure>
      <a class="titulo" href="${esc(enlace(n.url))}" data-leer="${esc(n.url)}" target="_blank" rel="noopener noreferrer">${esc(n.titulo)}</a>
      <div class="n-meta">
        <span class="ea-chip">${esc(CATEGORIAS[n.categoria] || 'Admisión')}</span>
        ${n.oficial ? '<span class="ea-chip" style="color:var(--ea-ok)">Sitio oficial</span>' : ''}
        ${esNueva(n) ? '<span class="ea-chip" style="color:var(--ea-accent)">Nueva</span>' : ''}
        <span class="ea-muted">${esc(n.fuente)} · ${esc(hace(n.fecha))}</span>
      </div>
      <div class="n-acciones">
        <button type="button" data-guardar="${esc(n.url)}" aria-pressed="${guardada}">${guardada ? 'Quitar' : 'Guardar'}</button>
        <button type="button" data-anotar="${esc(n.url)}">Anotar</button>
      </div>
    </li>`;
  }

  // Las notas recién llegadas se «pegan» en el tablero una tras otra.
  let pegadas = '';
  function pegar() {
    const huella = datos ? datos.actualizado : '';
    if (!huella || huella === pegadas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const notas = Array.from(document.querySelectorAll('#lista .n-nota')).slice(0, 9);
    if (!notas.length) return;
    pegadas = huella;
    notas.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(-18px) scale(1.06) rotate(-2deg)' }, { opacity: 1, transform: 'none' }],
      { duration: 320, delay: i * 70, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
  }

  function aviso() {
    if (!seguidas.length) return 'Convocatorias, fechas y resultados de tus universidades.';
    if (estado === 'error') return datos ? 'No se pudo actualizar. Ves lo último guardado en tu dispositivo (' + hace(datos.actualizado) + ').' : 'No se pudieron cargar las noticias. Consulta los sitios oficiales o intenta más tarde.';
    if (!datos) return 'Buscando noticias recientes…';
    return 'Actualizado ' + hace(datos.actualizado) + (datos.errores && datos.errores.length ? '. Sin respuesta para: ' + datos.errores.map((id) => (EA.universidad(id) || { sigla: id }).sigla).join(', ') : '');
  }

  function pinta() {
    $('estado').textContent = aviso();
    resumen();
    pestanas();
    const caja = $('lista');
    if (!seguidas.length && pestana !== 'guardadas') {
      caja.innerHTML = '<div class="ea-card n-vacio">' + (EA.mascota ? '<span class="ea-suelto">' + EA.mascota('lee') + '</span>' : '') + '<p>Elige arriba las universidades a las que quieres entrar.</p></div>';
      return;
    }
    if (estado === 'cargando' && !datos && pestana !== 'guardadas') {
      caja.innerHTML = '<div class="ea-cargando">' + (EA.mascota ? EA.mascota('anda') : '') + '<p class="ea-muted">Buscando noticias recientes…</p></div>';
      return;
    }

    const texto = $('buscar').value.trim().toLowerCase();
    const base = pestana === 'guardadas' ? guardadas.slice().sort((a, b) => b.fecha.localeCompare(a.fecha))
      : todas().filter((n) => pestana === 'todas' || n.uni === pestana);
    const visibles = base.filter((n) => (categoria === 'todo' || n.categoria === categoria) && (!texto || (n.titulo + ' ' + n.fuente).toLowerCase().includes(texto)));
    if (!visibles.length) {
      caja.innerHTML = '<p class="ea-card n-vacio">' + (pestana === 'guardadas' && !guardadas.length ? 'Aún no guardas notas. Usa «Guardar» en las que quieras tener a la mano.' : datos || pestana === 'guardadas' ? 'No hay noticias con ese filtro.' : 'Sin noticias por ahora.') + '</p>';
      return;
    }

    const destacar = pestana !== 'guardadas' && categoria === 'todo' && !texto;
    const grupos = [['Esta semana', 7], ['Este mes', 31], ['Anteriores', Infinity]];
    let desde = 0;
    caja.innerHTML = (destacar ? '<h2 class="n-grupo">Lo más reciente</h2><ul class="n-lista">' + tarjeta(visibles[0], true) + '</ul>' : '') +
      grupos.map(([nombre, dias]) => {
        const min = desde;
        desde = dias;
        const del = visibles.slice(destacar ? 1 : 0).filter((n) => { const d = (Date.now() - new Date(n.fecha)) / 864e5; return (min === 0 || d >= min) && d < dias; });
        return del.length ? `<h2 class="n-grupo">${nombre}</h2><ul class="n-lista">${del.map((n) => tarjeta(n)).join('')}</ul>` : '';
      }).join('');
    pegar();
  }

  async function cargar() {
    const mio = ++turno;
    if (!seguidas.length) return pinta();
    const clave = seguidas.slice().sort().join(',');
    const guardado = EA.store.get(CACHE, null);
    datos = guardado && guardado.clave === clave ? guardado.datos : null;
    estado = 'cargando';
    pinta();
    try {
      const res = await fetch(API + '?u=' + encodeURIComponent(clave), { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const nuevo = await res.json();
      if (!Array.isArray(nuevo.noticias)) throw new Error('Respuesta inválida');
      if (mio !== turno) return;
      datos = nuevo;
      estado = 'listo';
      EA.store.set(CACHE, { clave, datos });
      EA.store.set(VISTA, new Date().toISOString());
    } catch (e) {
      if (mio !== turno) return;
      estado = 'error';
    }
    pinta();
  }

  $('universidades').addEventListener('click', (e) => {
    const b = e.target.closest('[data-u]');
    if (!b) return;
    const id = b.dataset.u;
    seguidas = seguidas.includes(id) ? seguidas.filter((x) => x !== id) : seguidas.concat(id);
    EA.store.set(PREF, seguidas);
    chips();
    cargar();
    $('universidades').querySelector('[data-u="' + id + '"]')?.focus();
  });

  // Si la imagen del sitio no carga, queda la ficha con las siglas.
  $('lista').addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);

  // Los logotipos (casi cuadrados) se muestran completos; las fotos llenan la ficha.
  $('lista').addEventListener('load', (e) => { const i = e.target; if (i.tagName === 'IMG' && i.naturalWidth / i.naturalHeight < 1.35) i.classList.add('es-logo'); }, true);

  document.querySelector('main').addEventListener('click', (e) => {
    const leer = e.target.closest('[data-leer]');
    if (leer) {
      leidas.add(leer.dataset.leer);
      EA.store.set(LEIDAS, Array.from(leidas).slice(-300));
      leer.closest('.n-nota')?.classList.add('leida');
      return;
    }
    const c = e.target.closest('[data-c]');
    const p = e.target.closest('[data-p]');
    const g = e.target.closest('[data-guardar]');
    const an = e.target.closest('[data-anotar]');
    if (an) {
      const nota = todas().find((n) => n.url === an.dataset.anotar);
      const uni = nota && EA.universidad(nota.uni);
      if (nota) EA.apuntes?.nueva({ texto: nota.titulo + '\n\nFecha importante: ', color: 'rosa', etiqueta: 'Noticia · ' + (uni ? uni.sigla : ''), enlace: 'noticias.html' });
    } else if (c) {
      categoria = c.dataset.c;
      pinta();
      $('filtros').querySelector('[data-c="' + categoria + '"]')?.focus();
    } else if (p) {
      pestana = p.dataset.p;
      pinta();
      $('pestanas').querySelector('[data-p="' + pestana + '"]')?.focus();
    } else if (g) {
      const url = g.dataset.guardar;
      const ya = guardadas.some((n) => n.url === url);
      const nota = todas().find((n) => n.url === url);
      guardadas = ya ? guardadas.filter((n) => n.url !== url) : nota ? guardadas.concat(nota).slice(-60) : guardadas;
      EA.store.set(GUARDADAS, guardadas);
      const y = window.scrollY;
      pinta();
      window.scrollTo(0, y);
    }
  });
  $('buscar').addEventListener('input', pinta);
  $('actualizar').addEventListener('click', cargar);

  // Si no ha elegido nada, se parte de la universidad de su perfil.
  const perfil = EA.db && EA.db.usuario && EA.db.usuario();
  const delPerfil = (u) => {
    if (seguidas.length || !u || !EA.universidad(u.universidad)) return;
    seguidas = [u.universidad];
    $('elegir').open = false;
    chips();
    cargar();
  };
  $('elegir').open = !seguidas.length;
  chips();
  cargar();
  delPerfil(perfil);
  if (EA.db) EA.db.onCambio(delPerfil);
})();
