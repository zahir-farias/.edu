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
      <li class="ea-carpeta" style="--c:${u.color}">
        <div class="ea-carpeta-fondo" aria-hidden="true"></div>
        <p class="ea-carpeta-pestana">${u.id === meta ? '★ Tu meta' : 'Simulador'}</p>
        <span class="ea-carpeta-hojas" aria-hidden="true"><i></i><i></i></span>
        <div class="ea-carpeta-frente">
          <div class="ea-etiqueta"><b>${esc(u.sigla)}</b><span>${esc(u.nombre)}</span></div>
          <p class="text-xs font-bold grow">${esc(u.examen)} · ${resumen(u)}<br><span class="ea-muted">${esc(EA.CONFIANZA[u.confianza])}</span></p>
          <div class="flex flex-wrap gap-2">
            <a class="ea-btn ea-btn-sm principal" href="simulador.html?u=${u.id}">Abrir simulacro</a>
            <a class="ea-btn ea-btn-ghost ea-btn-sm secundario" href="libro.html?u=${u.id}">Guía</a>
          </div>
        </div>
      </li>`).join('') || '<li class="col-span-full text-center ea-muted">No hay simuladores con ese nombre.</li>';
  }

  buscar.addEventListener('input', pinta);
  EA.db.onCambio((u) => { meta = u ? u.universidad : null; pinta(); });
  EA.db.listo().then(() => { meta = EA.db.usuario()?.universidad || null; pinta(); });
  pinta();
})();
