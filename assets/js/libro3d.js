/* Libro en 3D: reparte cada tema en hojas y las voltea una por una.
   Uso: const libro = EA.libro3d(contenedor, { portada, contra, secciones: [{ id, titulo, html }], inicio, alCambiar }). */
(function () {
  'use strict';
  const EA = window.EA;
  const HUECO = 48;
  const CURVA = 'cubic-bezier(.42, .08, .18, 1)';
  const SUELTA = 'cubic-bezier(.23, 1, .32, 1)';
  const DURA = 680;
  const luego = window.requestIdleCallback || ((f) => setTimeout(f, 90));
  const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));

  EA.libro3d = function (host, op) {
    host.innerHTML = `
      <div class="l3-escena" tabindex="0" role="group" aria-label="Libro. Pasa las hojas con las flechas del teclado o arrastrando.">
        <div class="l3-libro"><div class="l3-lado l3-izq"></div><div class="l3-lado l3-der"></div><i class="l3-proy l3-proy-izq"></i><i class="l3-proy l3-proy-der"></i></div>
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
    const proyIzq = host.querySelector('.l3-proy-izq');
    const proyDer = host.querySelector('.l3-proy-der');

    let doble = false, W = 0, H = 0, hojas = [], pos = 0, ancho = 0, foco = null, orden = 0;
    // Cada «pliego» es una hoja física (frente y vuelta) que ya está armada antes de voltearla.
    const pliegos = new Map();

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
      pliegos.forEach((p) => p.el.remove());
      pliegos.clear();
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
      const h = i == null ? null : hojas[i];
      const tmp = document.createElement('div');
      if (!h || h.tipo === 'blanca') tmp.innerHTML = '<div class="l3-pag l3-papel"></div>';
      else if (h.tipo === 'flujo') tmp.innerHTML = plantilla(h.s, h.col);
      else if (h.tipo === 'portada') tmp.innerHTML = `<div class="l3-pag l3-tapa">${op.portada}</div>`;
      else tmp.innerHTML = `<div class="l3-pag l3-tapa l3-contra">${op.contra}</div>`;
      const el = tmp.firstElementChild;
      if (h && h.tipo === 'flujo') el.querySelector('.l3-folio').insertAdjacentHTML('beforeend', `<b>${i}</b>`);
      return el;
    }

    function nuevoPliego(iFrente, iDorso) {
      const el = document.createElement('div');
      el.className = 'l3-hoja';
      el.innerHTML = '<div class="l3-cara l3-frente"></div><div class="l3-cara l3-dorso"></div>';
      const caras = [el.firstChild, el.lastChild];
      libro.appendChild(el);
      [iFrente, iDorso].forEach((i, k) => {
        const pag = cara(i);
        caras[k].appendChild(pag);
        if (i != null && hojas[i] && hojas[i].tipo === 'flujo') acomoda(pag, hojas[i].col);
        caras[k].insertAdjacentHTML('beforeend', '<i class="l3-sombra"></i>');
      });
      return { el, frente: caras[0], dorso: caras[1], anim: null, vuelta: false };
    }

    const cuantos = () => (doble ? Math.ceil(hojas.length / 2) : hojas.length);
    function pliego(k) {
      if (k < 0 || k >= cuantos()) return null;
      if (!pliegos.has(k)) {
        const p = doble ? nuevoPliego(idx(2 * k), idx(2 * k + 1)) : nuevoPliego(k, null);
        p.k = k;
        if (k === 0) p.el.dataset.tapa = '1';
        pliegos.set(k, p);
        coloca(p);
      }
      return pliegos.get(k);
    }

    // Acomoda una hoja en reposo: volteada (a la izquierda) o sin voltear (a la derecha).
    function coloca(p) {
      if (p.anim || p.sujeta) return;
      const volteada = p.k < pos;
      const fondo = volteada ? pos - 1 - p.k : p.k - pos;
      p.el.style.transform = volteada ? 'rotateY(-180deg)' : 'rotateY(0deg)';
      p.el.style.zIndex = 500 - fondo;
      p.el.style.visibility = fondo > 1 || (volteada && !doble) ? 'hidden' : '';
      p.frente.inert = p.k !== pos;
      p.dorso.inert = !(doble && p.k === pos - 1);
    }

    // Prepara las hojas vecinas cuando el navegador está libre y suelta las lejanas.
    let pendiente = false;
    function vecinas() {
      if (pendiente) return;
      pendiente = true;
      luego(() => {
        pendiente = false;
        const falta = [pos, pos - 1, pos + 1, pos - 2, pos + 2].find((k) => k >= 0 && k < cuantos() && !pliegos.has(k));
        if (falta != null) { pliego(falta); vecinas(); return; }
        pliegos.forEach((p, k) => { if (Math.abs(k - pos) > 3 && !p.anim && !p.sujeta) { p.el.remove(); pliegos.delete(k); } });
      });
    }

    function acomodaTodo() {
      pliego(pos);
      if (pos > 0) pliego(pos - 1);
      pliegos.forEach(coloca);
      izq.classList.toggle('lleno', doble && par(pos)[0] != null);
      der.classList.toggle('lleno', par(pos)[1] != null);
      centra(pos);
      vecinas();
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
      pliegos.forEach((x) => { if (x.anim) { x.anim.onfinish = null; x.anim.cancel(); x.anim = null; } x.sujeta = false; });
      acomodaTodo();
      anuncia();
    }

    // ---------- Volteo ----------
    const giro = (g) => `rotateY(${g}deg) skewY(${(Math.sin((-g * Math.PI) / 180) * -1.6).toFixed(2)}deg)`;

    function sombras(p, desde, hasta, ms, curva) {
      const medio = Math.max(Math.sin((-desde * Math.PI) / 180), 0);
      p.el.querySelectorAll('.l3-sombra').forEach((x) => x.animate([{ opacity: medio * 0.5 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0 }], { duration: ms, easing: curva }));
      const haciaIzq = hasta < desde;
      const lado = (el, crece) => el.animate([
        { opacity: 0, transform: `scaleX(${crece ? 0.1 : 1})` },
        { opacity: 0.55, transform: 'scaleX(.6)', offset: 0.5 },
        { opacity: 0, transform: `scaleX(${crece ? 1 : 0.1})` }
      ], { duration: ms, easing: curva });
      lado(proyDer, !haciaIzq);
      if (doble) lado(proyIzq, haciaIzq);
    }

    function anima(p, desde, hasta, ms, curva) {
      if (p.anim) { p.anim.onfinish = null; p.anim.cancel(); }
      p.el.style.visibility = '';
      const n = ++orden;
      // La hoja que sale queda encima hasta la mitad; la que llega queda encima de las que ya llegaron.
      p.el.style.zIndex = 800 - (n % 90);
      clearTimeout(p.reloj);
      p.reloj = setTimeout(() => { p.el.style.zIndex = 800 + (n % 90); }, ms / 2);
      const cuadros = Math.abs(hasta - desde) > 90 ? [{ transform: giro(desde) }, { transform: giro((desde + hasta) / 2), offset: 0.5 }, { transform: giro(hasta) }] : [{ transform: giro(desde) }, { transform: giro(hasta) }];
      p.anim = p.el.animate(cuadros, { duration: ms, easing: curva, fill: 'forwards' });
      sombras(p, desde, hasta, ms, curva);
      p.anim.onfinish = () => {
        clearTimeout(p.reloj);
        p.el.style.transform = `rotateY(${hasta}deg)`;
        p.anim.cancel();
        p.anim = null;
        if (p.temporal) { p.el.remove(); pliegos.forEach(coloca); return; }
        pliegos.forEach(coloca);
        vecinas();
      };
    }

    const anguloDe = (p) => {
      const t = getComputedStyle(p.el).transform;
      if (!t || t === 'none') return 0;
      const m = new DOMMatrix(t);
      return -Math.abs((Math.atan2(-m.m13, m.m11) * 180) / Math.PI);
    };

    function ir(destino) {
      destino = limita(destino, 0, maxPos());
      if (destino === pos) return;
      if (reducido() || !libro.animate) { muestra(destino); return; }
      const dir = destino > pos ? 1 : -1;
      const origen = pos;
      if (Math.abs(destino - pos) === 1) {
        // Una hoja: se voltea la que ya está preparada; las siguientes pueden salir sin esperar.
        const p = pliego(dir > 0 ? pos : pos - 1);
        pliego(dir > 0 ? destino : destino - 1);
        const desde = p.anim ? anguloDe(p) : dir > 0 ? 0 : -180;
        pos = destino;
        pliegos.forEach(coloca);
        izq.classList.toggle('lleno', doble && par(pos)[0] != null);
        der.classList.toggle('lleno', par(pos)[1] != null);
        centra(pos);
        anima(p, desde, dir > 0 ? -180 : 0, DURA, CURVA);
        anuncia();
        return;
      }
      // Salto (índice o barra): una hoja de paso lleva de lo que se ve a lo que se pidió.
      muestra(pos);
      const frente = dir > 0 ? par(origen)[1] : par(destino)[1];
      const dorso = !doble ? null : dir > 0 ? par(destino)[0] : par(origen)[0];
      const paso = nuevoPliego(frente, dorso);
      paso.temporal = true;
      const quieta = dir > 0 ? (doble ? par(origen)[0] : null) : par(origen)[1];
      pos = destino;
      pliegos.forEach((x) => { x.el.remove(); });
      pliegos.clear();
      acomodaTodo();
      // Mientras pasa la hoja, el otro lado sigue mostrando lo anterior.
      let tapa = null;
      if (quieta != null) {
        tapa = nuevoPliego(dir > 0 ? null : quieta, dir > 0 ? quieta : null);
        tapa.el.style.transform = dir > 0 ? 'rotateY(-180deg)' : 'rotateY(0deg)';
        tapa.el.style.zIndex = 550;
      }
      anima(paso, dir > 0 ? 0 : -180, dir > 0 ? -180 : 0, DURA + 80, CURVA);
      if (tapa) setTimeout(() => tapa.el.remove(), DURA + 90);
      anuncia();
    }

    // ---------- Gestos ----------
    let toque = null;
    escena.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || toque || e.target.closest('a, button, input, label, summary')) return;
      toque = { x: e.clientX, y: e.clientY, id: e.pointerId, arrastra: false, rastro: [] };
    });
    escena.addEventListener('pointermove', (e) => {
      if (!toque || e.pointerId !== toque.id) return;
      const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
      if (!toque.arrastra) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
        const dir = dx < 0 ? 1 : -1;
        const destino = pos + dir;
        if (destino < 0 || destino > maxPos() || reducido()) return;
        const p = pliego(dir > 0 ? pos : pos - 1);
        if (p.anim) return;
        pliego(dir > 0 ? destino : destino - 1);
        Object.assign(toque, { arrastra: true, dir, p, destino, angulo: dir > 0 ? 0 : -180 });
        p.sujeta = true;
        p.el.style.visibility = '';
        p.el.style.zIndex = 900;
        foco = null;
        centra(destino);
        try { escena.setPointerCapture(e.pointerId); } catch (err) { /* el puntero ya no existe */ }
        escena.classList.add('arrastrando');
      }
      // El canto de la hoja sigue al dedo: su posición horizontal es el coseno del giro.
      const recorrido = limita(-dx * toque.dir, 0, W * 1.6);
      const avance = Math.acos(1 - (2 * recorrido) / (W * 1.6)) / Math.PI;
      toque.avance = avance;
      toque.angulo = toque.dir > 0 ? -180 * avance : -180 * (1 - avance);
      toque.p.el.style.transform = giro(toque.angulo);
      const luz = Math.sin(avance * Math.PI) * 0.5;
      toque.p.el.querySelectorAll('.l3-sombra').forEach((x) => { x.style.opacity = luz; });
      toque.rastro.push([performance.now(), e.clientX]);
      while (toque.rastro.length > 2 && performance.now() - toque.rastro[0][0] > 90) toque.rastro.shift();
    });
    const suelta = (e) => {
      if (!toque || e.pointerId !== toque.id) return;
      const t = toque;
      toque = null;
      escena.classList.remove('arrastrando');
      const dx = e.clientX - t.x, dy = e.clientY - t.y;
      if (t.arrastra) {
        const [t0, x0] = t.rastro[0] || [performance.now(), e.clientX];
        const veloz = (-(e.clientX - x0) * t.dir) / Math.max(16, performance.now() - t0);
        const llegar = e.type !== 'pointercancel' && (veloz > 0.35 || (veloz > -0.2 && t.avance > 0.42));
        const meta = llegar ? (t.dir > 0 ? -180 : 0) : (t.dir > 0 ? 0 : -180);
        const falta = Math.abs(meta - t.angulo) / 180;
        t.p.sujeta = false;
        t.p.el.querySelectorAll('.l3-sombra').forEach((x) => { x.style.opacity = ''; });
        if (llegar) pos = t.destino;
        pliegos.forEach(coloca);
        izq.classList.toggle('lleno', doble && par(pos)[0] != null);
        der.classList.toggle('lleno', par(pos)[1] != null);
        centra(pos);
        anima(t.p, t.angulo, meta, Math.round(180 + 380 * falta), SUELTA);
        anuncia();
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
