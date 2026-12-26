/* Noticias de las universidades que el alumno eligió seguir. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const PREF = 'ea_noticias_u';
  const CACHE = 'ea_noticias_v1';
  const VISTA = 'ea_noticias_visto';

  const CATEGORIAS = { todo: 'Todo', convocatoria: 'Convocatorias', fechas: 'Registro y fechas', resultados: 'Resultados', becas: 'Becas', admision: 'Admisión' };
  const API = (window.EA_CONFIG && window.EA_CONFIG.noticiasApi) ||
    (location.hostname.endsWith('github.io') ? 'https://edu-flame-five.vercel.app/api/noticias' : 'api/noticias');

  const $ = (id) => document.getElementById(id);
  const validas = (ids) => (Array.isArray(ids) ? ids.filter((id) => EA.universidad(id)) : []);
  let seguidas = validas(EA.store.get(PREF, []));
  let datos = null;
  let categoria = 'todo';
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

  function chips() {
    $('universidades').innerHTML = EA.universidades.map((u) => {
      const on = seguidas.includes(u.id);
      return `<button type="button" class="ea-btn ea-btn-sm ${on ? '' : 'ea-btn-ghost'}" aria-pressed="${on}" data-u="${u.id}">${esc(u.sigla)}</button>`;
    }).join('');
  }

  function oficiales() {
    $('oficiales').innerHTML = seguidas.length ? `<h2 class="font-bold mb-2 text-sm">Sitios oficiales</h2><ul class="space-y-2 text-sm">${seguidas.map((id) => {
      const u = EA.universidad(id);
      return `<li><a class="underline" href="${esc(u.fuente[1])}" target="_blank" rel="noopener noreferrer">${esc(u.sigla)} · ${esc(u.fuente[0])}</a></li>`;
    }).join('')}</ul><p class="text-xs ea-muted mt-3">Las fechas y requisitos válidos son los de la convocatoria oficial.</p>` : '';
  }

  function tarjeta(n) {
    const u = EA.universidad(n.uni);
    const nueva = visitaAnterior && n.fecha > visitaAnterior;
    const url = /^https?:\/\//i.test(n.url) ? n.url : '#';
    return `<li class="ea-card p-4 md:p-5">
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <span class="ea-chip text-white" style="background:${u.color};border-color:${u.color}">${esc(u.sigla)}</span>
        <span class="ea-chip">${esc(CATEGORIAS[n.categoria] || 'Admisión')}</span>
        ${n.oficial ? '<span class="ea-chip" style="color:var(--ea-ok)">Sitio oficial</span>' : ''}
        ${nueva ? '<span class="ea-chip" style="color:var(--ea-accent)">Nueva</span>' : ''}
        <span class="text-xs ea-muted ml-auto">${esc(hace(n.fecha))}</span>
      </div>
      <a class="font-bold leading-snug hover:underline block" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(n.titulo)}</a>
      <p class="text-xs ea-muted mt-1">${esc(n.fuente)}</p>
    </li>`;
  }

  function pinta() {
    const lista = $('lista');
    $('filtros').innerHTML = Object.entries(CATEGORIAS).map(([k, t]) => `<button type="button" class="ea-btn ea-btn-sm ${k === categoria ? '' : 'ea-btn-ghost'}" aria-pressed="${k === categoria}" data-c="${k}">${t}</button>`).join('');
    oficiales();

    if (!seguidas.length) {
      lista.innerHTML = '<p class="ea-card p-6 text-center">Elige arriba las universidades a las que quieres entrar.</p>';
      $('estado').textContent = '';
      return;
    }
    if (estado === 'cargando' && !datos) {
      lista.innerHTML = '<p class="text-center ea-muted py-8">Buscando noticias recientes…</p>';
      $('estado').textContent = '';
      return;
    }

    const texto = $('buscar').value.trim().toLowerCase();
    const todas = ((datos && datos.noticias) || []).filter((n) => seguidas.includes(n.uni) && EA.universidad(n.uni));
    const visibles = todas.filter((n) => (categoria === 'todo' || n.categoria === categoria) && (!texto || (n.titulo + ' ' + n.fuente).toLowerCase().includes(texto)));

    let aviso = '';
    if (estado === 'error') aviso = datos ? 'No se pudo actualizar. Esto es lo último guardado en tu dispositivo (' + hace(datos.actualizado) + ').' : 'No se pudieron cargar las noticias. Consulta los sitios oficiales o intenta más tarde.';
    else if (datos) aviso = 'Actualizado ' + hace(datos.actualizado) + (datos.errores && datos.errores.length ? '. Sin respuesta para: ' + datos.errores.map((id) => (EA.universidad(id) || { sigla: id }).sigla).join(', ') : '');
    $('estado').textContent = aviso;

    const grupos = [['Esta semana', 7], ['Este mes', 31], ['Anteriores', Infinity]];
    let desde = 0;
    lista.innerHTML = grupos.map(([nombre, dias]) => {
      const min = desde;
      desde = dias;
      const del = visibles.filter((n) => { const d = (Date.now() - new Date(n.fecha)) / 864e5; return d >= min && d < dias; });
      return del.length ? `<h2 class="ea-serif text-2xl font-semibold mt-6 mb-3">${nombre}</h2><ul class="space-y-3">${del.map(tarjeta).join('')}</ul>` : '';
    }).join('') || (datos ? '<p class="ea-card p-6 text-center">No hay noticias con ese filtro en los últimos meses.</p>' : '');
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
  $('filtros').addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    categoria = b.dataset.c;
    pinta();
    $('filtros').querySelector('[data-c="' + categoria + '"]')?.focus();
  });
  $('buscar').addEventListener('input', pinta);
  $('actualizar').addEventListener('click', cargar);

  // Si no ha elegido nada, se parte de la universidad de su perfil.
  const perfil = EA.db && EA.db.usuario && EA.db.usuario();
  const delPerfil = (u) => {
    if (seguidas.length || !u || !EA.universidad(u.universidad)) return;
    seguidas = [u.universidad];
    chips();
    cargar();
  };
  chips();
  cargar();
  delPerfil(perfil);
  if (EA.db) EA.db.onCambio(delPerfil);
})();
