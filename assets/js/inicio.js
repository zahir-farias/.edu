/* Portada: accesos directos a cada institución y cifras reales del contenido. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const tira = document.getElementById('tira');
  const fichas = EA.universidades.filter((u) => u.id !== 'exani').map((u) =>
    `<a class="ea-card px-6 py-4 shrink-0 snap-start font-bold no-underline" href="simulador.html?u=${u.id}"><span class="ea-punto" style="--c:${u.color}" aria-hidden="true"></span>${esc(u.nombre)}</a>`).join('');
  tira.innerHTML = fichas;
  document.getElementById('total-unis').textContent = EA.universidades.length;
})();
