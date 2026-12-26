/* Portada: notas de cada institución, cifras reales y pregunta de ejemplo. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  // ---------- Paquete de notas: una por institución ----------
  const zona = document.getElementById('paquete-zona');
  const paquete = document.getElementById('paquete');
  const siglas = document.getElementById('siglas');
  siglas.innerHTML = EA.universidades.map((u, i) => `
    <li style="--i:${i};--giro:${[-3, 2.2, -1.4, 3, -2.4][i % 5]}deg">
      <a href="biblioteca.html#g-${u.id}" aria-label="${esc(u.nombre)}, ver su guía en la biblioteca">${esc(u.sigla)}</a>
    </li>`).join('');
  const notas = [...siglas.children];

  // Las notas rodean al paquete; guardadas, todas se encogen hasta su boca.
  function acomoda() {
    const columnas = zona.clientWidth >= 520 ? 5 : 4;
    const filas = columnas === 5 ? 4 : 5;
    zona.style.setProperty('--columnas', columnas);
    zona.style.setProperty('--filas', filas);
    const libres = [];
    for (let f = 1; f <= filas; f++) {
      for (let c = 1; c <= columnas; c++) {
        if (!(c > 1 && c < columnas && f > 1 && f < filas)) libres.push([c, f]);
      }
    }
    notas.forEach((li, i) => {
      const [c, f] = libres[i] || [1, filas + 1];
      li.style.gridColumn = c;
      li.style.gridRow = f;
    });
    const boca = paquete.offsetTop + paquete.offsetHeight * 0.2;
    const centro = paquete.offsetLeft + paquete.offsetWidth / 2;
    notas.forEach((li, i) => {
      const x = centro + ((i % 7) - 3) * paquete.offsetWidth * 0.085;
      const y = boca + (i % 3) * 7;
      li.style.setProperty('--dx', `${x - li.offsetLeft - li.offsetWidth / 2}px`);
      li.style.setProperty('--dy', `${y - li.offsetTop - li.offsetHeight / 2}px`);
    });
  }

  let fijo = false, encima = false, espera = 0;
  function pinta() {
    const abierto = fijo || encima;
    zona.classList.toggle('abierto', abierto);
    paquete.setAttribute('aria-expanded', String(abierto));
    siglas.inert = !abierto; // guardadas no se pueden tocar ni enfocar
  }
  // Con ratón basta acercarse; al alejarse se guardan tras un instante.
  zona.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(espera);
    encima = true;
    pinta();
  });
  zona.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    espera = window.setTimeout(() => { encima = false; fijo = false; pinta(); }, 260);
  });
  // Con dedo o teclado se abre y se cierra tocando el paquete.
  paquete.addEventListener('click', () => { fijo = !fijo; pinta(); });
  zona.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    fijo = false; encima = false;
    paquete.focus();
    pinta();
  });
  zona.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !zona.contains(e.relatedTarget)) { fijo = false; pinta(); }
  });

  acomoda();
  pinta();
  // Sin animación al acomodar por primera vez o al cambiar el tamaño.
  requestAnimationFrame(() => zona.classList.add('listo'));
  if ('ResizeObserver' in window) {
    let ancho = zona.clientWidth;
    new ResizeObserver(() => {
      if (zona.clientWidth === ancho) return;
      ancho = zona.clientWidth;
      zona.classList.remove('listo');
      acomoda();
      requestAnimationFrame(() => zona.classList.add('listo'));
    }).observe(zona);
  }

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
