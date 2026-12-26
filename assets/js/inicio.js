/* Portada: accesos directos a cada institución y cifras reales del contenido. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const tira = document.getElementById('tira');
  const fichas = EA.universidades.filter((u) => u.id !== 'exani').map((u) =>
    `<a class="ea-card px-6 py-4 shrink-0 font-bold opacity-80 hover:opacity-100" href="simulador.html?u=${u.id}">${esc(u.nombre)}</a>`).join('');
  tira.innerHTML = fichas;
  document.getElementById('total-unis').textContent = EA.universidades.length;
})();
