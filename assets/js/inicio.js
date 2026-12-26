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

  document.querySelector('[data-abrir-apuntes]').addEventListener('click', () => EA.apuntes?.abrir());

  // Compartir: el menú del teléfono si existe; si no, se copia la dirección.
  document.querySelector('[data-compartir]').addEventListener('click', async (e) => {
    const boton = e.currentTarget;
    const url = location.origin + location.pathname.replace(/index\.html$/, '');
    try {
      if (navigator.share) { await navigator.share({ title: 'EstudiandoAndo', text: 'Simuladores y guías gratis para el examen de admisión', url }); return; }
      await navigator.clipboard.writeText(url);
      boton.textContent = 'Dirección copiada';
    } catch (err) {
      if (err && err.name !== 'AbortError') boton.textContent = 'Copia la dirección de arriba';
    }
  });

  const aviso = document.getElementById('ejemplo-respuesta');
  document.querySelectorAll('[data-ejemplo]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-ejemplo]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    const bien = b.dataset.ejemplo === '5';
    aviso.textContent = bien ? '¡Correcto! 3x = 15, así que x = 5.' : 'Casi. Resta 6 a los dos lados y divide entre 3.';
    const cara = document.getElementById('ejemplo-mascota');
    if (cara && EA.mascota) {
      cara.innerHTML = EA.mascota(bien ? 'celebra' : 'lee');
      if (bien) cara.firstElementChild.classList.add('ea-brinca');
    }
  }));
})();
