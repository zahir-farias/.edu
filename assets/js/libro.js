/* Lector de las guías (ebooks): se arma con la estructura del examen, la teoría propia y práctica de los bancos. */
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
  // Qué bancos alimentan la práctica de cada capítulo.
  const BANCOS = { redaccion: ['redaccion', 'espanol'], ingles: ['ingles'], lectura: [] };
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

  // ---------- Práctica: siempre la misma selección para cada guía ----------
  function practica(m) {
    const r = EA.rng(EA.hash('libro:' + u.id + ':' + m));
    const out = [];
    if (m === 'lectura') {
      r.sample(EA.lecturas.lectura || [], 2).forEach((p) => {
        p.items.slice(0, 5).forEach((base, i) => out.push(Object.assign({ pasaje: i === 0 ? p : null }, base, EA.armarOpciones(base, nOpciones, r))));
      });
      return out;
    }
    const materias = BANCOS[m] || [m];
    const fijos = [], gens = [];
    materias.forEach((x) => {
      fijos.push.apply(fijos, EA.bancos[x] || []);
      gens.push.apply(gens, EA.generadores[x] || []);
    });
    const nGen = Math.min(gens.length, fijos.length ? 4 : 8);
    const vistos = new Set();
    r.sample(gens, nGen).forEach((g) => {
      const made = g.fn(EA.rng(EA.hash(u.id + g.id)));
      vistos.add(made.q + made.ok);
      out.push(Object.assign({}, made, EA.armarOpciones(made, nOpciones, r)));
    });
    r.sample(fijos, 10 - nGen).forEach((base) => {
      if (!vistos.has(base.q + base.ok)) out.push(Object.assign({}, base, EA.armarOpciones(base, nOpciones, r)));
    });
    return r.shuffle(out);
  }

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
<p>Esta es una guía de estudio <b>independiente</b> elaborada por EstudiandoAndo. <b>No es la guía oficial</b> de ${esc(u.nombre)} ni de Ceneval, y no tiene su aval. Las explicaciones y los reactivos son material propio, organizado según los temas que se evalúan.</p>
<p>Antes de inscribirte confirma en la <b>convocatoria oficial</b> fechas, requisitos, sede y estructura del examen.</p>
<h3>Cómo usar la guía</h3>
<ol><li>Haz primero un <a href="simulador.html?u=${u.id}">simulacro</a> para saber dónde estás.</li>
<li>Estudia un capítulo, haz su práctica sin mirar las respuestas y revisa la clave al final.</li>
<li>Anota cada error con la razón (no lo sabía, leí mal, calculé mal).</li>
<li>Repite el simulador: cada intento genera una versión distinta.</li></ol>` },
    { id: 'examen', titulo: 'El examen', html: `
<table><tbody><tr><th>Examen</th><td class="izq">${esc(u.examen)}</td></tr><tr><th>Reactivos</th><td class="izq">${cuentan} que cuentan${diagnostico ? ', más ' + diagnostico + ' de diagnóstico' : ''}</td></tr>
<tr><th>Tiempo de la sesión</th><td class="izq">${horas(u.minutos)}</td></tr><tr><th>Opciones</th><td class="izq">${nOpciones} por reactivo</td></tr></tbody></table>
<p><b>${esc(EA.CONFIANZA[u.confianza])}.</b> ${esc(u.nota)}</p>
<p>Fuente para verificar: <a href="${esc(u.fuente[1])}" rel="noopener" target="_blank">${esc(u.fuente[0])}</a> (${esc(u.fuente[1])})</p>
<h3>Estructura</h3>${estructura()}` },
    ...(EA.temarios && EA.temarios[u.id] ? [{ id: 'temario', titulo: 'Temario', html: EA.temarios[u.id] }] : []),
    { id: 'plan', titulo: 'Plan de estudio de 8 semanas', html: '<p>Dedica de 1.5 a 2 horas diarias, cinco o seis días por semana. Ajusta el ritmo a la fecha de tu examen.</p>' + plan() },
    { id: 'estrategias', titulo: 'Estrategias para el día del examen', html: `
<ul>
<li>Tienes en promedio <b>${porReactivo} segundos por reactivo</b>. Si uno se atora, márcalo y sigue.</li>
<li>Primera vuelta: contesta lo que sabes. Segunda: lo que requiere cálculo. Tercera: lo marcado.</li>
<li>Lee la pregunta completa; cuidado con «NO», «EXCEPTO» y «INCORRECTA».</li>
<li>Descarta opciones antes de decidir. Si la convocatoria no penaliza errores, no dejes nada en blanco.</li>
<li>Revisa que la respuesta marcada corresponda al número del reactivo.</li>
<li>La noche anterior duerme bien; lleva identificación y lo que pida tu ficha, y llega con tiempo.</li>
</ul>` }
  ];

  // ---------- Armado ----------
  const letra = (i) => 'ABCDEF'[i];
  const clave = [];
  let folio = 0;

  const capHtml = caps.map((m, ci) => {
    const t = EA.teoria[m];
    const preguntas = practica(m).map((it) => {
      folio++;
      const lec = it.pasaje ? '<div class="pasaje"><p class="pasaje-t">' + esc(it.pasaje.titulo) + '</p><div class="ea-lectura">' + esc(it.pasaje.texto) + '</div></div>' : '';
      clave.push({ n: folio, c: it.c, e: it.e, ok: it.o[it.c] });
      // Enunciados, opciones y explicaciones son HTML propio (igual que en el simulador).
      return lec + '<div class="reactivo"><p><b>' + folio + '.</b> ' + it.q + '</p>' + (it.fig ? '<div class="figura">' + it.fig + '</div>' : '') +
        '<ol class="opciones">' + it.o.map((o, i) => '<li><b>' + letra(i) + ')</b> ' + o + '</li>').join('') + '</ol>' +
        '<details><summary>Ver respuesta</summary><p><b>' + letra(it.c) + ') ' + it.o[it.c] + '.</b> ' + (it.e || '') + '</p></details></div>';
    }).join('');
    return '<section class="capitulo" id="c-' + m + '"><p class="sobre">Capítulo ' + (ci + 1) + '</p><h2>' + esc(t.titulo) + '</h2>' + t.html +
      '<h3 class="practica-t">Práctica</h3>' + preguntas +
      '<label class="hecho"><input type="checkbox" data-cap="' + m + '"> Ya estudié este capítulo</label></section>';
  }).join('');

  const claveHtml = '<section class="capitulo solo-impresion" id="clave"><h2>Clave de respuestas</h2>' +
    clave.map((k) => '<p class="k"><b>' + k.n + '. ' + letra(k.c) + ')</b> ' + k.ok + (k.e ? ' — ' + k.e : '') + '</p>').join('') + '</section>';

  const indice = fijas.map((s) => '<li><a href="#' + s.id + '">' + esc(s.titulo) + '</a></li>').join('') +
    caps.map((m) => '<li data-li="' + m + '"><a href="#c-' + m + '">' + esc(titulo(m)) + '</a></li>').join('');

  app.innerHTML = `
    <div class="libro-barra no-imprimir">
      <a class="ea-btn ea-btn-ghost ea-btn-sm" href="biblioteca.html"><span class="material-symbols-outlined text-[18px]">arrow_back</span>Biblioteca</a>
      <span class="grow"></span>
      <a class="ea-btn ea-btn-ghost ea-btn-sm" href="simulador.html?u=${u.id}">Simulador</a>
      <a class="ea-btn ea-btn-sm" href="libros/guia-${u.id}.pdf" download><span class="material-symbols-outlined text-[18px]">download</span>Descargar PDF</a>
    </div>
    <div class="libro-rejilla">
      <aside class="indice no-imprimir"><details${window.matchMedia('(min-width: 900px)').matches ? ' open' : ''}><summary>Índice <span id="avance" class="ea-muted"></span></summary><ol>${indice}</ol></details></aside>
      <article class="libro">
        <div class="portada" style="--c:${u.color}">
          <p class="marca">EstudiandoAndo</p>
          <p class="sigla">${esc(u.sigla)}</p>
          <h1>Guía de estudio ${EDICION}</h1>
          <p>${esc(u.nombre)} · ${esc(u.examen)}</p>
          <p class="aviso">Material independiente de preparación. No oficial.</p>
        </div>
        <section class="capitulo solo-impresion"><h2>Contenido</h2><ol>${indice}</ol></section>
        ${fijas.map((s) => '<section class="capitulo" id="' + s.id + '"><h2>' + esc(s.titulo) + '</h2>' + s.html + '</section>').join('')}
        ${capHtml}
        ${claveHtml}
      </article>
    </div>`;

  app.querySelectorAll('.libro table').forEach((t) => {
    const d = document.createElement('div');
    d.className = 'ea-tabla';
    t.replaceWith(d);
    d.appendChild(t);
  });

  // Avance de estudio guardado en el dispositivo.
  const KEY = 'ea_libro_' + u.id;
  const hechos = new Set(EA.store.get(KEY, []));
  const pinta = () => {
    app.querySelectorAll('[data-li]').forEach((li) => li.classList.toggle('listo', hechos.has(li.dataset.li)));
    document.getElementById('avance').textContent = '· ' + caps.filter((c) => hechos.has(c)).length + '/' + caps.length;
  };
  app.querySelectorAll('input[data-cap]').forEach((box) => {
    box.checked = hechos.has(box.dataset.cap);
    box.addEventListener('change', () => {
      if (box.checked) hechos.add(box.dataset.cap); else hechos.delete(box.dataset.cap);
      EA.store.set(KEY, Array.from(hechos));
      pinta();
    });
  });
  pinta();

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

  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  document.body.dataset.listo = '1';
})();
