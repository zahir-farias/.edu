/* Catálogo de simuladores. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const lista = document.getElementById('simuladores');
  const buscar = document.getElementById('buscar');
  const limpia = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let meta = null;

  function pinta() {
    const q = limpia(buscar.value.trim());
    const visibles = EA.universidades.filter((u) => !q || limpia(u.sigla + ' ' + u.nombre + ' ' + u.examen).includes(q))
      .sort((a, b) => (b.id === meta) - (a.id === meta));
    const resumen = (u) => {
      const bp = u.variantes[0].bp;
      const n = EA.requeridos(bp);
      const extra = EA.totalReactivos(bp) - n;
      return n + ' reactivos' + (extra ? ' (+' + extra + ' opcionales)' : '') + ' · ' + EA.minutosPara(u, bp, n) + ' min';
    };
    lista.innerHTML = visibles.map((u) => `
      <li class="ea-card p-5 flex flex-col gap-3" style="border-top:6px solid ${u.color}">
        <div class="flex items-start justify-between gap-3">
          <p class="ea-serif text-4xl font-bold leading-none">${esc(u.sigla)}</p>
          ${u.id === meta ? '<span class="ea-chip">Tu meta</span>' : ''}
        </div>
        <p class="text-sm font-bold">${esc(u.nombre)}</p>
        <p class="text-xs ea-muted grow">${esc(u.examen)} · ${resumen(u)}<br>${esc(EA.CONFIANZA[u.confianza])}</p>
        <div class="flex flex-wrap gap-2">
          <a class="ea-btn ea-btn-sm" href="simulador.html?u=${u.id}">Hacer simulacro</a>
          <a class="ea-btn ea-btn-ghost ea-btn-sm" href="libro.html?u=${u.id}">Guía</a>
        </div>
      </li>`).join('') || '<li class="col-span-full text-center ea-muted">No hay simuladores con ese nombre.</li>';
  }

  buscar.addEventListener('input', pinta);
  EA.db.onCambio((u) => { meta = u ? u.universidad : null; pinta(); });
  EA.db.listo().then(() => { meta = EA.db.usuario()?.universidad || null; pinta(); });
  pinta();
})();
