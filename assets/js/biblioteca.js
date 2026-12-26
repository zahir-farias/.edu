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
      <li class="ea-card overflow-hidden flex flex-col">
        <a href="libro.html?u=${u.id}" class="ea-portada block p-6 pl-8 text-white" style="background:linear-gradient(160deg, ${u.color}, #081538 130%)">
          <span class="block text-[10px] tracking-[.25em] uppercase opacity-80">Guía 2027</span>
          <span class="block ea-serif text-5xl font-bold leading-none mt-3">${esc(u.sigla)}</span>
        </a>
        <div class="p-5 flex flex-col gap-3 grow">
          <p class="text-sm font-bold">${esc(u.nombre)}</p>
          <p class="text-xs ea-muted grow">${esc(u.examen)} · ${esc(EA.CONFIANZA[u.confianza])}</p>
          <div class="flex flex-wrap gap-2">
            <a class="ea-btn ea-btn-sm" href="libro.html?u=${u.id}">Leer en línea</a>
            <a class="ea-btn ea-btn-ghost ea-btn-sm" href="libros/guia-${u.id}.pdf" download><span class="material-symbols-outlined text-[18px]">download</span>PDF</a>
          </div>
        </div>
      </li>`).join('') || '<li class="col-span-full text-center ea-muted">No hay guías con ese nombre.</li>';
  }

  buscar.addEventListener('input', pinta);
  pinta();
})();
