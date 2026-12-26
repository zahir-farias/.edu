/* Portada: escudos de cada institución, cifras reales y pregunta de ejemplo. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  // ---------- Escudos en papel que se van turnando ----------
  const ESCUDOS = new Set(['unam']); // ids con imagen en assets/img/escudos/<id>.png
  const lista = document.getElementById('escudos');
  const botonPausa = document.getElementById('escudos-pausa');
  const botonTodos = document.getElementById('escudos-todos');
  const unis = EA.universidades.filter((u) => u.id !== 'exani');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  let todos = false, pausado = false, encima = false, aLaVista = true, turno = 0, siguiente = 0, puestos = [];

  const recorte = (u) => `
    <a href="simulador.html?u=${u.id}" aria-label="Simulador de ${esc(u.nombre)}" style="--c:${u.color}">
      <span class="ea-papel-sombra"><span class="ea-papel-escudo">
        ${ESCUDOS.has(u.id) ? `<img src="assets/img/escudos/${u.id}.png" alt="" width="160" height="160" decoding="async">` : `<span class="ea-sello-uni" aria-hidden="true">${esc(u.sigla)}</span>`}
      </span></span>
      <span class="ea-escudo-nombre">${esc(u.sigla)}</span>
    </a>`;

  const cuantos = () => (window.innerWidth >= 900 ? 5 : window.innerWidth >= 560 ? 4 : 4);
  const completo = () => todos || quieto.matches;

  function reparte() {
    const n = completo() ? unis.length : cuantos();
    puestos = unis.slice(0, n).map((u, i) => i);
    siguiente = n % unis.length;
    lista.classList.toggle('completo', completo());
    lista.innerHTML = puestos.map((k, i) => `<li style="--giro:${[-2.2, 1.6, -0.8, 2.4, -1.6][i % 5]}deg">${recorte(unis[k])}</li>`).join('');
    botonPausa.hidden = completo();
    botonTodos.hidden = quieto.matches;
  }

  // Cada turno, un solo recorte se voltea y enseña otra universidad.
  function voltea() {
    if (completo() || pausado || encima || !aLaVista || document.hidden) return;
    const lugar = [0, 2, 4, 1, 3].filter((i) => i < puestos.length)[turno++ % puestos.length];
    while (puestos.includes(siguiente)) siguiente = (siguiente + 1) % unis.length;
    const nueva = siguiente;
    siguiente = (siguiente + 1) % unis.length;
    puestos[lugar] = nueva;
    const li = lista.children[lugar];
    const sale = li.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-8px) rotateY(90deg)' }], { duration: 240, easing: 'cubic-bezier(.55,0,.85,.36)', fill: 'forwards' });
    sale.onfinish = () => {
      li.innerHTML = recorte(unis[nueva]);
      li.firstElementChild.animate([{ transform: 'translateY(-8px) rotateY(-90deg)' }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.23,1,.32,1)' });
    };
  }

  botonPausa.addEventListener('click', () => {
    pausado = !pausado;
    botonPausa.setAttribute('aria-pressed', String(pausado));
    botonPausa.textContent = pausado ? 'Continuar' : 'Pausar';
  });
  botonTodos.addEventListener('click', () => {
    todos = !todos;
    botonTodos.setAttribute('aria-pressed', String(todos));
    botonTodos.textContent = todos ? 'Ver menos' : 'Ver todas';
    reparte();
  });
  // Mientras alguien apunta o navega con teclado, nada cambia bajo su mano.
  lista.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
  lista.addEventListener('pointerleave', () => { encima = false; });
  lista.addEventListener('focusin', () => { encima = true; });
  lista.addEventListener('focusout', () => { encima = false; });
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; }).observe(lista);
  let ancho = cuantos();
  window.addEventListener('resize', () => { if (cuantos() !== ancho) { ancho = cuantos(); reparte(); } });
  quieto.addEventListener?.('change', reparte);
  reparte();
  window.setInterval(voltea, 1300);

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
