/* Libro en 3D: reparte cada tema en hojas y las voltea una por una.
   Uso: const libro = EA.libro3d(contenedor, { portada, contra, secciones: [{ id, titulo, html }], inicio, alCambiar }). */
(function () {
  'use strict';
  const EA = window.EA;
  const HUECO = 48;
  const CURVA = 'cubic-bezier(.45, .05, .25, 1)';
  const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));

  EA.libro3d = function (host, op) {
    host.innerHTML = `
      <div class="l3-escena" tabindex="0" role="group" aria-label="Libro. Pasa las hojas con las flechas del teclado o arrastrando.">
        <div class="l3-libro"><div class="l3-lado l3-izq"></div><div class="l3-lado l3-der"></div></div>
      </div>
      <div class="l3-controles">
        <button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-l3="ant"><span class="material-symbols-outlined text-[18px]">chevron_left</span><span class="l3-txt">Anterior</span></button>
        <input type="range" class="l3-rango" min="0" step="1" aria-label="Ir a una hoja">
        <button type="button" class="ea-btn ea-btn-sm" data-l3="sig"><span class="l3-txt">Siguiente</span><span class="material-symbols-outlined text-[18px]">chevron_right</span></button>
      </div>
      <p class="l3-estado ea-muted" aria-live="polite"></p>`;

    const escena = host.querySelector('.l3-escena');
    const libro = host.querySelector('.l3-libro');
    const izq = host.querySelector('.l3-izq');
    const der = host.querySelector('.l3-der');
    const rango = host.querySelector('.l3-rango');
    const estado = host.querySelector('.l3-estado');

    let doble = false, W = 0, H = 0, hojas = [], pos = 0, turno = null, ancho = 0, foco = null;
    const cache = new Map();

    // ---------- Hojas ----------
    const plantilla = (s, col) => `<div class="l3-pag l3-papel"><div class="l3-caja"><div class="capitulo l3-flujo">${s.html}</div></div><p class="l3-folio"><span>${s.titulo}</span></p></div>`;

    function acomoda(pag, col) {
      const caja = pag.querySelector('.l3-caja');
      const flujo = pag.querySelector('.l3-flujo');
      const cw = caja.clientWidth, ch = caja.clientHeight;
      flujo.style.width = flujo.style.columnWidth = cw + 'px';
      flujo.style.height = ch + 'px';
      flujo.style.columnGap = HUECO + 'px';
      flujo.style.transform = `translateX(${-col * (cw + HUECO)}px)`;
      return { caja, cw };
    }

    function mide(s) {
      const probeta = document.createElement('div');
      probeta.className = 'l3-lado l3-probeta';
      probeta.innerHTML = plantilla(s, 0);
      libro.appendChild(probeta);
      const { caja, cw } = acomoda(probeta.firstElementChild, 0);
      const n = Math.max(1, Math.round((caja.scrollWidth + HUECO) / (cw + HUECO)));
      probeta.remove();
      return n;
    }

    function arma() {
      cache.clear();
      hojas = [{ tipo: 'portada' }];
      op.secciones.forEach((s) => {
        const n = mide(s);
        for (let col = 0; col < n; col++) hojas.push({ tipo: 'flujo', s, col });
      });
      // En dos páginas, la contraportada debe quedar del lado izquierdo.
      if (doble && hojas.length % 2 === 0) hojas.push({ tipo: 'blanca' });
      hojas.push({ tipo: 'contra' });
      hojas.forEach((h, i) => { h.n = i; });
    }

    function cara(i) {
      const h = hojas[i];
      if (!h) return null;
      if (cache.has(i)) return cache.get(i);
      const tmp = document.createElement('div');
      if (h.tipo === 'flujo') tmp.innerHTML = plantilla(h.s, h.col);
      else if (h.tipo === 'portada') tmp.innerHTML = `<div class="l3-pag l3-tapa">${op.portada}</div>`;
      else if (h.tipo === 'contra') tmp.innerHTML = `<div class="l3-pag l3-tapa l3-contra">${op.contra}</div>`;
      else tmp.innerHTML = '<div class="l3-pag l3-papel"></div>';
      const el = tmp.firstElementChild;
      if (h.tipo === 'flujo') el.querySelector('.l3-folio').insertAdjacentHTML('beforeend', `<b>${i}</b>`);
      cache.set(i, el);
      if (cache.size > 8) cache.delete(cache.keys().next().value);
      return el;
    }

    function pon(lado, i) {
      const el = i == null ? null : cara(i);
      lado.replaceChildren();
      lado.classList.toggle('lleno', !!el);
      if (!el) return;
      lado.appendChild(el);
      const h = hojas[i];
      if (h.tipo === 'flujo') acomoda(el, h.col);
    }

    // ---------- Posiciones: en dos páginas una posición son dos hojas ----------
    const maxPos = () => (doble ? Math.ceil((hojas.length - 1) / 2) : hojas.length - 1);
    const idx = (i) => (i >= 0 && i < hojas.length ? i : null);
    const par = (p) => (doble ? [idx(2 * p - 1), idx(2 * p)] : [null, idx(p)]);
    const posDe = (i) => (doble ? Math.ceil(i / 2) : i);
    const visibles = (p) => par(p).filter((i) => i != null).map((i) => hojas[i]);
    // La hoja «actual»: la del tema que se pidió, si está a la vista; si no, la primera con texto.
    const principal = (p) => { const v = visibles(p); const h = v.find((x) => x.s && x.s.id === foco) || v.find((x) => x.s) || v[0]; return h ? h.n : 0; };

    function centra(p) {
      libro.classList.toggle('al-inicio', doble && p === 0);
      libro.classList.toggle('al-final', doble && par(p)[1] == null);
    }

    function actual() {
      const h = hojas[principal(pos)];
      return { sec: h && h.s ? h.s.id : null, titulo: h && h.s ? h.s.titulo : h && h.tipo === 'contra' ? 'Contraportada' : 'Portada', col: h ? h.col || 0 : 0, pagina: h ? h.n : 0, total: hojas.length };
    }

    function anuncia() {
      rango.max = maxPos();
      rango.value = pos;
      host.querySelector('[data-l3=ant]').disabled = pos === 0;
      host.querySelector('[data-l3=sig]').disabled = pos === maxPos();
      const a = actual();
      const temas = [...new Set(visibles(pos).filter((h) => h.s).map((h) => h.s.titulo))];
      estado.innerHTML = (temas.join(' · ') || a.titulo) + ' · hoja ' + (a.pagina + 1) + ' de ' + a.total;
      op.alCambiar && op.alCambiar(a);
    }

    function muestra(p) {
      pos = limita(p, 0, maxPos());
      const [a, b] = par(pos);
      pon(izq, a);
      pon(der, b);
      centra(pos);
      anuncia();
    }

    // ---------- Volteo ----------
    function prepara(destino) {
      const dir = destino > pos ? 1 : -1;
      const origen = pos;
      const hoja = document.createElement('div');
      hoja.className = 'l3-hoja';
      hoja.innerHTML = '<div class="l3-cara l3-frente"></div><div class="l3-cara l3-dorso"></div>';
      const frente = hoja.firstChild, dorso = hoja.lastChild;
      const llena = (caraEl, i) => {
        if (i == null) { caraEl.innerHTML = '<div class="l3-pag l3-papel"></div>'; return; }
        pon(caraEl, i);
      };
      libro.appendChild(hoja);
      if (doble) {
        const [li, ld] = par(origen), [di, dd] = par(destino);
        if (dir > 0) { llena(frente, ld); llena(dorso, di); pon(der, dd); }
        else { llena(frente, dd); llena(dorso, li); pon(izq, di); }
      } else if (dir > 0) {
        llena(frente, origen); llena(dorso, null); pon(der, destino);
      } else {
        llena(frente, destino); llena(dorso, null); pon(der, origen);
      }
      // Mientras se abre o se cierra el libro, el conjunto se desliza hacia su nuevo centro.
      centra(destino);
      const de = dir > 0 ? 0 : -180;
      const a = dir > 0 ? -180 : 0;
      hoja.style.transform = `rotateY(${de}deg)`;
      return { hoja, dir, origen, destino, de, a, angulo: de };
    }

    function termina(t, llegar) {
      t.hoja.remove();
      if (turno === t) turno = null;
      muestra(llegar ? t.destino : t.origen);
    }

    function anima(t, desde, llegar, ms) {
      const hasta = llegar ? t.a : t.de;
      const anim = t.hoja.animate([{ transform: `rotateY(${desde}deg)` }, { transform: `rotateY(${hasta}deg)` }], { duration: ms, easing: CURVA, fill: 'forwards' });
      t.hoja.querySelectorAll('.l3-cara').forEach((c) => c.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(.82)' }, { filter: 'brightness(1)' }], { duration: ms, easing: 'linear' }));
      t.anim = anim;
      t.llegar = llegar;
      anim.onfinish = () => termina(t, llegar);
    }

    function apura() {
      if (!turno) return;
      const t = turno;
      if (t.anim) { t.anim.onfinish = null; t.anim.cancel(); }
      termina(t, t.llegar !== false);
    }

    function ir(destino) {
      apura();
      destino = limita(destino, 0, maxPos());
      if (destino === pos) return;
      if (reducido() || !libro.animate) { muestra(destino); return; }
      turno = prepara(destino);
      anima(turno, turno.de, true, 700);
    }

    // ---------- Gestos ----------
    let toque = null;
    escena.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || toque || e.target.closest('a, button, input, label, summary')) return;
      apura();
      toque = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, arrastra: false };
    });
    escena.addEventListener('pointermove', (e) => {
      if (!toque || e.pointerId !== toque.id) return;
      const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
      if (!toque.arrastra) {
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
        const destino = pos + (dx < 0 ? 1 : -1);
        if (destino < 0 || destino > maxPos() || reducido()) return;
        toque.arrastra = true;
        toque.dir = dx < 0 ? 1 : -1;
        foco = null;
        turno = prepara(destino);
        try { escena.setPointerCapture(e.pointerId); } catch (err) { /* el puntero ya no existe */ }
        escena.classList.add('arrastrando');
      }
      const avance = limita((-dx * toque.dir) / (W * 1.3), 0, 1);
      turno.angulo = turno.de + (turno.a - turno.de) * avance;
      turno.avance = avance;
      turno.hoja.style.transform = `rotateY(${turno.angulo}deg)`;
    });
    const suelta = (e) => {
      if (!toque || e.pointerId !== toque.id) return;
      const t = toque;
      toque = null;
      escena.classList.remove('arrastrando');
      const dx = e.clientX - t.x, dy = e.clientY - t.y;
      if (t.arrastra && turno) {
        const veloz = (-dx * t.dir) / Math.max(1, performance.now() - t.t);
        const llegar = e.type !== 'pointercancel' && (turno.avance > 0.33 || veloz > 0.4);
        const falta = llegar ? 1 - turno.avance : turno.avance;
        anima(turno, turno.angulo, llegar, 160 + 420 * falta);
        return;
      }
      if (e.type === 'pointercancel' || Math.abs(dx) > 8 || Math.abs(dy) > 8 || String(window.getSelection())) return;
      // Un toque en las orillas pasa de hoja; en la portada, en cualquier parte.
      const r = libro.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      foco = null;
      if (pos === 0) ir(1);
      else if (x > 0.82) ir(pos + 1);
      else if (x < 0.18) ir(pos - 1);
    };
    escena.addEventListener('pointerup', suelta);
    escena.addEventListener('pointercancel', suelta);

    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-l3]');
      if (b) { foco = null; ir(pos + (b.dataset.l3 === 'sig' ? 1 : -1)); return; }
      const enlace = e.target.closest('a[href^="#"]');
      if (enlace) { e.preventDefault(); irA(enlace.getAttribute('href').slice(1).replace(/^c-/, '')); }
    });
    rango.addEventListener('input', () => {
      const h = hojas[principal(Number(rango.value))];
      estado.innerHTML = (h && h.s ? h.s.titulo : 'Portada') + ' · hoja ' + (h.n + 1) + ' de ' + hojas.length;
    });
    rango.addEventListener('change', () => { foco = null; ir(Number(rango.value)); });

    function tecla(e) {
      if (host.hidden || document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, [contenteditable], .ea-cuaderno')) return;
      const paso = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
      if (paso) { e.preventDefault(); foco = null; ir(pos + paso); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); foco = null; ir(e.key === 'Home' ? 0 : maxPos()); }
    }
    document.addEventListener('keydown', tecla);

    function irA(id, col) {
      const h = hojas.find((x) => x.s && x.s.id === id && x.col === (col || 0)) || hojas.find((x) => x.s && x.s.id === id);
      if (!h) return;
      foco = id;
      const destino = posDe(h.n);
      if (destino === pos) anuncia(); else ir(destino);
    }

    // ---------- Tamaño ----------
    function mideEscena() {
      ancho = window.innerWidth;
      const disp = host.clientWidth;
      doble = disp >= 620;
      W = doble ? Math.min(Math.floor(disp / 2) - 10, 480) : Math.min(disp - 8, 520);
      H = Math.round(limita(window.innerHeight - (doble ? 250 : 300), 420, 680));
      host.classList.toggle('l3-simple', !doble);
      host.style.setProperty('--w', W + 'px');
      host.style.setProperty('--h', H + 'px');
    }

    function monta(donde) {
      apura();
      mideEscena();
      arma();
      let destino = 0;
      if (donde && donde.sec) {
        foco = donde.sec;
        const h = hojas.find((x) => x.s && x.s.id === donde.sec && x.col === donde.col) || hojas.find((x) => x.s && x.s.id === donde.sec);
        if (h) destino = posDe(h.n);
      } else if (donde && donde.pagina === -1) destino = maxPos();
      muestra(destino);
    }

    let espera = 0;
    window.addEventListener('resize', () => {
      // En el teléfono la barra del navegador cambia solo el alto: no hace falta repartir de nuevo.
      if (window.innerWidth === ancho || host.hidden) return;
      clearTimeout(espera);
      espera = setTimeout(() => monta(actual()), 200);
    });

    monta(op.inicio);
    return { ir, irA, actual, repartir: () => monta(actual()) };
  };
})();
