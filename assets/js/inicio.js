/* Portada: notas de cada institución, cifras reales y pregunta de ejemplo. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  // Una nota por institución; cada una lleva a su guía en el estante de la biblioteca.
  document.getElementById('siglas').innerHTML = EA.universidades.map((u, i) => `
    <li style="--giro:${[-2.4, 1.8, -1, 2.6, -1.8][i % 5]}deg">
      <a href="biblioteca.html#g-${u.id}" aria-label="${esc(u.nombre)}, ver su guía en la biblioteca">${esc(u.sigla)}</a>
    </li>`).join('');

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
