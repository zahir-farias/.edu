/* «Mis apuntes»: cuaderno de notas adhesivas disponible en todo el sitio.
   Se guarda en este dispositivo (una libreta por cuenta, otra para quien no ha iniciado sesión). */
(function () {
  'use strict';
  const EA = window.EA;
  if (!EA || !EA.store) return;
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  EA.iconoNota = '<svg class="ea-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14a1 1 0 0 1 1 1v11l-6 6H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 21v-5a1 1 0 0 1 1-1h5M8 8h8M8 12h5"/></svg>';
  const COLORES = [['amarillo', 'Amarillo'], ['azul', 'Azul'], ['rosa', 'Rosa'], ['verde', 'Verde']];
  const MAX = 200;

  const usuario = () => (EA.db && EA.db.usuario ? EA.db.usuario() : null);
  const clave = () => 'ea_notas' + (usuario() ? ':' + usuario().id : '');
  // Solo se aceptan enlaces a páginas propias.
  const enlaceSeguro = (h) => (/^[a-z]+\.html([?#][\w=&#%.-]*)?$/i.test(h || '') ? h : '');
  const lee = () => {
    const v = EA.store.get(clave(), []);
    return Array.isArray(v) ? v.filter((n) => n && n.id) : [];
  };
  const guarda = (lista) => {
    const ok = EA.store.set(clave(), lista.slice(0, MAX));
    cuenta();
    return ok;
  };

  const boton = document.getElementById('ea-notas');
  let dialogo = null, borrada = null;

  function cuenta() {
    if (!boton) return;
    const n = lee().length;
    const insignia = boton.querySelector('b');
    insignia.textContent = n > 99 ? '99+' : n;
    insignia.hidden = !n;
    boton.setAttribute('aria-label', 'Mis apuntes' + (n ? ', ' + n : ''));
  }

  const tarjeta = (n, i) => `<li class="ea-ficha ea-ficha-${esc(n.color)}" data-id="${esc(n.id)}" style="--giro:${[-0.8, 0.6, -0.3, 0.9][i % 4]}deg">
      <textarea rows="4" maxlength="1000" aria-label="Texto de la nota" placeholder="Escribe aquí…">${esc(n.texto)}</textarea>
      ${n.etiqueta ? (enlaceSeguro(n.enlace) ? `<a class="ea-origen" href="${esc(n.enlace)}">${esc(n.etiqueta)}</a>` : `<span class="ea-origen">${esc(n.etiqueta)}</span>`) : ''}
      <div class="ea-ficha-pie">
        <span class="ea-colores" role="group" aria-label="Color">${COLORES.map(([c, t]) => `<button type="button" class="ea-ficha-${c}" data-color="${c}" aria-label="${t}" aria-pressed="${n.color === c}"></button>`).join('')}</span>
        <button type="button" class="ea-borrar" data-borrar>Borrar</button>
      </div>
    </li>`;

  function pinta() {
    const lista = lee();
    const ul = dialogo.querySelector('ul');
    ul.innerHTML = lista.map(tarjeta).join('');
    dialogo.querySelector('.ea-cuaderno-vacio').hidden = lista.length > 0;
    dialogo.querySelector('.ea-deshacer').hidden = !borrada;
  }

  function crea() {
    dialogo = document.createElement('dialog');
    dialogo.className = 'ea-cuaderno';
    dialogo.setAttribute('aria-labelledby', 'ea-cuaderno-titulo');
    dialogo.innerHTML = `
      <div class="ea-cuaderno-cab">
        <h2 id="ea-cuaderno-titulo" class="ea-manuscrita">Mis apuntes</h2>
        <button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-cerrar>Cerrar</button>
      </div>
      <button type="button" class="ea-btn ea-btn-sm" data-nueva>+ Nota nueva</button>
      <p class="ea-muted ea-cuaderno-aviso">Se guardan solo en este dispositivo.</p>
      <div class="ea-cuaderno-vacio"><span class="ea-suelto">${EA.mascota ? EA.mascota('escribe') : ''}</span><p class="ea-muted">Aún no hay notas. Apunta una fórmula, una fecha o una duda.</p></div>
      <p class="ea-deshacer" role="status" hidden>Nota borrada. <button type="button" data-deshacer>Deshacer</button></p>
      <ul class="ea-fichas"></ul>`;
    document.body.appendChild(dialogo);

    dialogo.addEventListener('click', (e) => {
      if (e.target === dialogo || e.target.closest('[data-cerrar]')) { dialogo.close(); return; }
      if (e.target.closest('[data-nueva]')) { agrega(EA.contexto ? EA.contexto() : {}); return; }
      if (e.target.closest('[data-deshacer]') && borrada) {
        const lista = lee();
        lista.splice(borrada.i, 0, borrada.nota);
        borrada = null;
        guarda(lista);
        pinta();
        return;
      }
      const ficha = e.target.closest('[data-id]');
      if (!ficha) return;
      const lista = lee();
      const i = lista.findIndex((n) => n.id === ficha.dataset.id);
      if (i < 0) return;
      const color = e.target.closest('[data-color]');
      if (color) {
        lista[i].color = color.dataset.color;
        guarda(lista);
        ficha.className = 'ea-ficha ea-ficha-' + color.dataset.color;
        ficha.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(b === color)));
      } else if (e.target.closest('[data-borrar]')) {
        borrada = { i, nota: lista.splice(i, 1)[0] };
        guarda(lista);
        pinta();
      }
    });
    dialogo.addEventListener('input', (e) => {
      const ficha = e.target.closest('[data-id]');
      if (!ficha) return;
      const lista = lee();
      const n = lista.find((x) => x.id === ficha.dataset.id);
      if (!n) return;
      n.texto = e.target.value;
      if (!guarda(lista)) dialogo.querySelector('.ea-cuaderno-aviso').textContent = 'No se pudo guardar: el navegador no tiene espacio o bloquea el almacenamiento.';
    });
    // Las notas que se quedaron en blanco no se conservan.
    dialogo.addEventListener('close', () => {
      borrada = null;
      guarda(lee().filter((n) => n.texto.trim()));
    });
  }

  function abrir() {
    if (!dialogo) crea();
    pinta();
    if (!dialogo.open) dialogo.showModal();
  }

  function agrega(datos) {
    const nota = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      texto: String(datos.texto || '').slice(0, 1000),
      color: datos.color || 'amarillo',
      etiqueta: String(datos.etiqueta || '').slice(0, 90),
      enlace: enlaceSeguro(datos.enlace),
      ts: Date.now()
    };
    borrada = null;
    guarda([nota].concat(lee()));
    if (!dialogo || !dialogo.open) abrir(); else pinta();
    const area = dialogo.querySelector('[data-id="' + nota.id + '"] textarea');
    if (area) { area.focus(); area.setSelectionRange(area.value.length, area.value.length); }
  }

  EA.apuntes = { abrir, nueva: agrega, lista: lee, guardar: (datos) => { guarda([Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), color: 'amarillo', ts: Date.now() }, datos, { enlace: enlaceSeguro(datos.enlace) })].concat(lee())); } };

  boton?.addEventListener('click', abrir);
  EA.db?.onCambio((u) => {
    // Las notas escritas antes de iniciar sesión pasan a la libreta de la cuenta.
    if (u) {
      const sueltas = EA.store.get('ea_notas', []);
      if (sueltas.length) { EA.store.set(clave(), sueltas.concat(lee()).slice(0, MAX)); EA.store.remove('ea_notas'); }
    }
    cuenta();
    if (dialogo && dialogo.open) pinta();
  });
  cuenta();
})();
