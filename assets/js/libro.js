/* Lector de las guías (ebooks): estructura del examen, consejos y la teoría de cada tema. Las preguntas viven en los simuladores. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const app = document.getElementById('app');
  const params = new URLSearchParams(location.search);
  const u = EA.universidad(params.get('u') || '');
  const EDICION = '2027';

  if (!u) {
    app.innerHTML = '<p class="text-center px-4">No encontramos esa guía. <a class="underline font-bold" href="biblioteca.html">Ver la biblioteca</a>.</p>';
    return;
  }
  document.title = 'Guía ' + u.sigla + ' ' + EDICION + ' | EstudiandoAndo';

  const ORDEN = ['lectura', 'redaccion', 'vocabulario', 'razonamiento', 'blandas', 'abstracto', 'aritmetica', 'algebra', 'geometria', 'trigonometria', 'analitica', 'calculo', 'probabilidad', 'financieras', 'fisica', 'quimica', 'biologia', 'salud', 'historia_mx', 'historia_un', 'geografia', 'civica', 'economia', 'derecho', 'administracion', 'psicologia', 'filosofia', 'literatura', 'arte', 'ingles'];
  // La UV evalúa estas habilidades aunque su estructura no liste cada materia.
  const UV_MATERIAS = ['lectura', 'redaccion', 'vocabulario', 'razonamiento', 'aritmetica', 'algebra', 'geometria', 'probabilidad'];

  function capitulos() {
    const set = new Set();
    u.variantes.forEach((v) => v.bp.secciones.forEach((s) => {
      if (s.lectura) set.add(s.lectura === 'lectura_en' ? 'ingles' : 'lectura');
      (s.materias || []).forEach((m) => set.add(m === 'espanol' ? 'redaccion' : m));
    }));
    if (u.id === 'uv') UV_MATERIAS.forEach((m) => set.add(m));
    return ORDEN.filter((m) => set.has(m) && EA.teoria[m]);
  }

  const caps = capitulos();
  const titulo = (m) => EA.teoria[m].titulo;
  const nOpciones = u.variantes[0].bp.opciones;

  // ---------- Partes fijas ----------
  const horas = (min) => (min % 60 === 0 ? min / 60 + ' horas' : Math.floor(min / 60) + ' h ' + (min % 60) + ' min');

  function estructura() {
    return u.variantes.map((v) => {
      const total = EA.requeridos(v.bp);
      const extra = EA.totalReactivos(v.bp) - total;
      const filas = v.bp.secciones.map((s) => '<tr><td>' + esc(s.nombre) + (s.diagnostico ? ' *' : '') + '</td><td>' + s.n + '</td></tr>').join('');
      return (u.variantes.length > 1 ? '<h3>' + esc(v.nombre) + '</h3>' : '') +
        '<table><thead><tr><th>Sección</th><th>Reactivos</th></tr></thead><tbody>' + filas + '<tr><th>Reactivos que cuentan</th><th>' + total + '</th></tr>' + (extra ? '<tr><td>Con las secciones de diagnóstico</td><td>' + (total + extra) + '</td></tr>' : '') + '</tbody></table>';
    }).join('') + (u.variantes.some((v) => v.bp.secciones.some((s) => s.diagnostico)) ? '<p class="nota">* Sección de diagnóstico: en general no suma al puntaje, pero contéstala.</p>' : '');
  }

  function plan() {
    const porSemana = Math.ceil(caps.length / 6);
    const filas = [];
    for (let i = 0; i < 6; i++) {
      const bloque = caps.slice(i * porSemana, (i + 1) * porSemana);
      filas.push([String(i + 1), bloque.length ? bloque.map(titulo).join(', ') : 'Repaso de tus temas más débiles']);
    }
    filas.push(['7', 'Dos simulacros completos con tiempo, en días distintos, y repaso de errores']);
    filas.push(['8', 'Un simulacro final, fórmulas y descanso. No estudies temas nuevos el último día']);
    return '<table><thead><tr><th class="sem">Semana</th><th>Qué estudiar</th></tr></thead><tbody>' + filas.map((f) => '<tr><td>' + f[0] + '</td><td class="izq">' + esc(f[1]) + '</td></tr>').join('') + '</tbody></table>';
  }

  const maxTotal = Math.max.apply(null, u.variantes.map((v) => EA.totalReactivos(v.bp)));
  const porReactivo = Math.round((u.minutos * 60) / maxTotal);
  const cuentan = Array.from(new Set(u.variantes.map((v) => EA.requeridos(v.bp)))).sort((a, b) => b - a).join(' o ');
  const diagnostico = maxTotal - Math.max.apply(null, u.variantes.map((v) => EA.requeridos(v.bp)));

  const fijas = [
    { id: 'uso', titulo: 'Antes de empezar', html: `
<p>Esta es una guía de estudio <b>independiente</b> elaborada por EstudiandoAndo. <b>No es la guía oficial</b> de ${esc(u.nombre)} ni de Ceneval, y no tiene su aval. Aquí están los temas de donde salen las preguntas, explicados con material propio.</p>
<p>Antes de inscribirte confirma en la <b>convocatoria oficial</b> fechas, requisitos, sede y estructura del examen.</p>
<h3>Cómo usar la guía</h3>
<ol><li>Haz primero un <a href="simulador.html?u=${u.id}">simulacro</a> para saber dónde estás.</li>
<li>Estudia un tema y pega notas con lo que quieras recordar.</li>
<li>Contesta en el simulador y anota cada error con su razón (no lo sabía, leí mal, calculé mal).</li>
<li>Regresa al tema que fallaste. Cada simulacro genera una versión distinta.</li></ol>` },
    { id: 'examen', titulo: 'El examen', html: `
<table><tbody><tr><th>Examen</th><td class="izq">${esc(u.examen)}</td></tr><tr><th>Reactivos</th><td class="izq">${cuentan} que cuentan${diagnostico ? ', más ' + diagnostico + ' de diagnóstico' : ''}</td></tr>
<tr><th>Tiempo de la sesión</th><td class="izq">${horas(u.minutos)}</td></tr><tr><th>Opciones</th><td class="izq">${nOpciones} por reactivo</td></tr></tbody></table>
<p><b>${esc(EA.CONFIANZA[u.confianza])}.</b> ${esc(u.nota)}</p>
<p>Fuente para verificar: <a href="${esc(u.fuente[1])}" rel="noopener" target="_blank">${esc(u.fuente[0])}</a> (${esc(u.fuente[1])})</p>
<h3>Estructura</h3>${estructura()}` },
    { id: 'esperar', titulo: 'Qué esperar del examen real', html: EA.esperar(u) },
    ...EA.guiaComun(u, porReactivo, maxTotal),
    ...(EA.temarios && EA.temarios[u.id] ? [{ id: 'temario', titulo: 'Temario', html: EA.temarios[u.id] }] : []),
    { id: 'plan', titulo: 'Plan de estudio de 8 semanas', html: '<p>Dedica de 1.5 a 2 horas diarias, cinco o seis días por semana. Ajusta el ritmo a la fecha de tu examen.</p>' + plan() }
  ];

  // ---------- Armado ----------
  const nota = (m) => (EA.teoria[m].claves ? '<div class="ea-post ea-nota nota-ideas" style="--giro:-.6deg"><p class="ea-manuscrita">Ideas clave</p><ul>' + EA.teoria[m].claves.map((c) => '<li>' + c + '</li>').join('') + '</ul></div>' : '');
  const cuerpo = (m, ci) => '<p class="sobre">Tema ' + (ci + 1) + '</p><h2>' + esc(titulo(m)) + '</h2>' + nota(m) + EA.teoria[m].html;

  const capHtml = caps.map((m, ci) => '<section class="capitulo" id="c-' + m + '">' + cuerpo(m, ci) +
    '<label class="hecho"><input type="checkbox" data-cap="' + m + '"> Ya estudié este tema</label></section>').join('');

  const indice = fijas.map((s) => '<li><a href="#' + s.id + '">' + esc(s.titulo) + '</a></li>').join('') +
    caps.map((m) => '<li data-li="' + m + '"><a href="#c-' + m + '">' + esc(titulo(m)) + '</a></li>').join('');

  const portada = `
          <p class="ea-logo marca">${EA.logotipo ? EA.logotipo() : 'EstudiandoAndo'}</p>
          <p class="sigla">${esc(u.sigla)}</p>
          <h1>Guía de estudio ${EDICION}</h1>
          <p>${esc(u.nombre)} · ${esc(u.examen)}</p>
          <p class="aviso">Material independiente de preparación. No oficial.</p>`;

  app.innerHTML = `
    <div class="libro-barra no-imprimir">
      <a class="ea-btn ea-btn-ghost ea-btn-sm" href="biblioteca.html"><span class="material-symbols-outlined text-[18px]">arrow_back</span>Biblioteca</a>
      <span class="grow"></span>
      <div class="l3-modo" role="group" aria-label="Forma de leer">
        <button type="button" data-modo="libro">Libro</button>
        <button type="button" data-modo="lectura">Lectura</button>
      </div>
      <a class="ea-btn ea-btn-ghost ea-btn-sm" href="simulador.html?u=${u.id}">Simulador</a>
      <a class="ea-btn ea-btn-sm" href="libros/guia-${u.id}.pdf" download><span class="material-symbols-outlined text-[18px]">download</span>PDF</a>
    </div>
    <div class="libro-rejilla">
      <aside class="indice no-imprimir"><details${window.matchMedia('(min-width: 900px)').matches ? ' open' : ''}><summary>Índice <span id="avance" class="ea-muted"></span></summary><ol>${indice}</ol></details></aside>
      <div class="libro-centro">
        <div id="visor" class="no-imprimir" style="--c:${u.color}"></div>
        <div class="l3-acciones no-imprimir">
          <button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" id="pegar-nota">${EA.iconoNota || ''}Pegar una nota</button>
          <label class="hecho" id="hecho-visor" hidden><input type="checkbox"> Ya estudié este tema</label>
        </div>
        <article class="libro">
          <div class="portada" style="--c:${u.color}">${portada}</div>
          <section class="capitulo solo-impresion"><h2>Contenido</h2><ol>${indice}</ol></section>
          ${fijas.map((s) => '<section class="capitulo" id="' + s.id + '"><h2>' + esc(s.titulo) + '</h2>' + s.html + '</section>').join('')}
          ${capHtml}
        </article>
      </div>
    </div>`;

  app.querySelectorAll('.libro table').forEach((t) => {
    const d = document.createElement('div');
    d.className = 'ea-tabla';
    t.replaceWith(d);
    d.appendChild(t);
  });

  const secciones = [{ id: 'contenido', titulo: 'Contenido', html: '<h2>Contenido</h2><ol class="l3-indice">' + indice + '</ol>' }]
    .concat(fijas.map((s) => ({ id: s.id, titulo: esc(s.titulo), html: '<h2>' + esc(s.titulo) + '</h2>' + s.html })))
    .concat(caps.map((m, ci) => ({ id: m, titulo: esc(titulo(m)), html: cuerpo(m, ci) })));

  // Avance de estudio guardado en el dispositivo.
  const KEY = 'ea_libro_' + u.id;
  const hechos = new Set(EA.store.get(KEY, []));
  const pinta = () => {
    app.querySelectorAll('[data-li]').forEach((li) => li.classList.toggle('listo', hechos.has(li.dataset.li)));
    document.getElementById('avance').textContent = '· ' + caps.filter((c) => hechos.has(c)).length + '/' + caps.length;
  };
  const marca = (cap, si) => {
    if (si) hechos.add(cap); else hechos.delete(cap);
    EA.store.set(KEY, Array.from(hechos));
    app.querySelectorAll('input[data-cap="' + cap + '"]').forEach((b) => { b.checked = si; });
    pinta();
  };
  app.querySelectorAll('input[data-cap]').forEach((box) => {
    box.checked = hechos.has(box.dataset.cap);
    box.addEventListener('change', () => marca(box.dataset.cap, box.checked));
  });
  pinta();

  // ---------- Libro en 3D y lectura continua ----------
  const visor = document.getElementById('visor');
  const hechoVisor = document.getElementById('hecho-visor');
  const cajaHecho = hechoVisor.querySelector('input');
  const MARCA = 'ea_hoja_' + u.id;
  const ancla = () => decodeURIComponent(location.hash.slice(1)).replace(/^c-/, '');
  let libro = null, actual = null;

  function alCambiar(a) {
    actual = a;
    if (a.sec) EA.store.set(MARCA, { sec: a.sec, col: a.col }); else EA.store.set(MARCA, null);
    const esTema = caps.includes(a.sec);
    hechoVisor.hidden = !esTema;
    cajaHecho.checked = esTema && hechos.has(a.sec);
    app.querySelectorAll('.indice a').forEach((l) => {
      const aqui = l.getAttribute('href').slice(1).replace(/^c-/, '') === a.sec;
      if (aqui) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  }
  cajaHecho.addEventListener('change', () => actual && marca(actual.sec, cajaHecho.checked));

  function armaLibro() {
    const inicio = ancla() ? { sec: ancla(), col: 0 } : EA.store.get(MARCA, null);
    libro = EA.libro3d(visor, {
      secciones, inicio, alCambiar,
      portada: portada + '<p class="l3-abrir">Toca para abrir</p>',
      contra: '<div class="l3-mascota">' + EA.mascota('lee') + '</div><p class="sigla-chica">Mucho éxito</p><p>Ahora ponlo a prueba en el simulador de ' + esc(u.sigla) + '.</p><p><a class="ea-btn ea-btn-sm l3-boton" href="simulador.html?u=' + u.id + '">Ir al simulador</a></p>'
    });
  }

  function modo(cual, guardar) {
    const esLibro = cual !== 'lectura';
    app.classList.toggle('modo-libro', esLibro);
    app.querySelectorAll('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.modo === 'libro') === esLibro)));
    visor.hidden = !esLibro;
    if (guardar) EA.store.set('ea_lector', cual);
    if (!esLibro) { hechoVisor.hidden = true; return; }
    if (!libro) armaLibro(); else libro.repartir();
  }
  app.querySelectorAll('[data-modo]').forEach((b) => b.addEventListener('click', () => modo(b.dataset.modo, true)));

  app.querySelector('.indice').addEventListener('click', (e) => {
    const l = e.target.closest('a[href^="#"]');
    if (!l || !app.classList.contains('modo-libro') || !libro) return;
    e.preventDefault();
    libro.irA(l.getAttribute('href').slice(1).replace(/^c-/, ''));
    if (!window.matchMedia('(min-width: 900px)').matches) l.closest('details').open = false;
    visor.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });

  document.getElementById('pegar-nota').addEventListener('click', () => {
    const libroAbierto = app.classList.contains('modo-libro') && actual;
    const sec = libroAbierto ? actual.sec : null;
    EA.apuntes?.nueva({
      etiqueta: 'Guía ' + u.sigla + (libroAbierto && sec ? ' · ' + actual.titulo.replace(/&amp;/g, '&') : ''),
      enlace: 'libro.html?u=' + u.id + (sec ? '#' + sec : '')
    });
  });

  // Se reparte en hojas cuando las letras ya cargaron; si no, las cuentas salen mal.
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    modo(EA.store.get('ea_lector', 'libro'));
    if (ancla() && !app.classList.contains('modo-libro')) (document.getElementById('c-' + ancla()) || document.getElementById(ancla()))?.scrollIntoView();
    document.body.dataset.listo = '1';
  });

  // Si el PDF aún no está publicado, el botón imprime la página.
  const boton = app.querySelector('a[download]');
  if (location.protocol.startsWith('http')) {
    fetch(boton.getAttribute('href'), { method: 'HEAD' }).then((res) => {
      if (res.ok) return;
      boton.removeAttribute('download');
      boton.href = '#';
      boton.addEventListener('click', (e) => { e.preventDefault(); window.print(); });
    }).catch(() => {});
  }

  window.addEventListener('hashchange', () => { if (ancla() && libro && app.classList.contains('modo-libro')) libro.irA(ancla()); });
})();
