/* Catálogo de guías: leer en línea o descargar en PDF. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const lista = document.getElementById('guias');
  const buscar = document.getElementById('buscar');
  const limpia = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function pinta() {
    const q = limpia(buscar.value.trim());
    const visibles = EA.universidades.filter((u) => !q || limpia(u.sigla + ' ' + u.nombre + ' ' + u.examen).includes(q));
    lista.innerHTML = visibles.map((u) => `
      <li id="g-${u.id}" class="ea-estante" style="--c:${u.color}">
        <a class="ea-tomo" href="libro.html?u=${u.id}" aria-label="Leer la guía de ${esc(u.sigla)}">
          <span class="ea-tomo-atras" aria-hidden="true"></span>
          <span class="ea-tomo-hojas" aria-hidden="true"></span>
          <span class="ea-tomo-tapa">
            <span class="ea-tomo-serie">Guía 2027</span>
            <span class="ea-tomo-sigla${u.sigla.length > 5 ? ' larga' : ''}">${esc(u.sigla)}</span>
            <span class="ea-tomo-gato" aria-hidden="true">${EA.mascota ? EA.mascota('marca') : ''}</span>
          </span>
        </a>
        <span class="ea-repisa" aria-hidden="true"></span>
        <p class="text-sm font-bold">${esc(u.nombre)}</p>
        <p class="text-xs ea-muted grow">${esc(u.examen)} · ${esc(EA.CONFIANZA[u.confianza])}</p>
        <div class="flex flex-wrap justify-center gap-2">
          <a class="ea-btn ea-btn-sm" href="libro.html?u=${u.id}">Abrir libro</a>
          <a class="ea-btn ea-btn-ghost ea-btn-sm" href="libros/guia-${u.id}.pdf" download><span class="material-symbols-outlined text-[18px]">download</span>PDF</a>
        </div>
      </li>`).join('') || '<li class="col-span-full text-center ea-muted">No hay guías con ese nombre.</li>';
  }

  buscar.addEventListener('input', pinta);
  pinta();

  // Quien llega desde una nota de la portada va directo a ese libro.
  const elegido = location.hash.startsWith('#g-') && document.getElementById(location.hash.slice(1));
  if (elegido) {
    elegido.classList.add('ea-elegido');
    requestAnimationFrame(() => elegido.scrollIntoView({ block: 'center' }));
  }
})();
