/* Interfaz del simulador: configuración, examen y resultados. */
(function () {
  'use strict';
  const EA = window.EA;
  const app = document.getElementById('app');
  const params = new URLSearchParams(location.search);
  const u = EA.universidad(params.get('u'));
  const CURSO = 'ea_curso_v1';
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const esc = EA.esc;

  if (!u) { location.replace('aprendizaje.html'); return; }
  document.title = 'Simulador ' + u.sigla + ' | EstudiandoAndo';

  let st = null;      // examen en curso
  let reloj = null;
  const pref = EA.store.get('ea_pref_' + u.id, {});
  let conf = {
    v: u.variantes.some((x) => x.id === params.get('v')) ? params.get('v') : (u.variantes.some((x) => x.id === pref.v) ? pref.v : u.variantes[0].id),
    modo: pref.modo || 'simulacro',
    alcance: -1,
    diag: !!pref.diag
  };

  const variante = (id) => u.variantes.find((x) => x.id === id) || u.variantes[0];
  const plano = (html) => {
    const s = String(html);
    if (s.indexOf('<svg') >= 0) return '[figura]';
    const d = document.createElement('div');
    d.innerHTML = s.replace(/<br>/g, ' ');
    return d.textContent.trim();
  };
  const hora = (seg) => {
    const s = Math.max(0, Math.round(seg));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(x).padStart(2, '0');
  };
  const arriba = () => window.scrollTo({ top: 0 });
  const CLIP = '<svg class="ea-clip" viewBox="0 0 24 60" aria-hidden="true"><path d="M17 16v30a7 7 0 0 1-14 0V11a5 5 0 0 1 10 0v32a2.5 2.5 0 0 1-5 0V17"/></svg>';
  // Al cambiar de reactivo con el ratón o el dedo, la hoja nueva entra deslizándose (con teclado, al instante).
  function deslizarHoja(dir) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelector('.ea-hoja-examen')?.animate([{ transform: `translateX(${dir * 36}px) rotate(${dir * 0.8}deg)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  function blueprint() {
    const bp = variante(conf.v).bp;
    const secciones = conf.alcance >= 0 ? [bp.secciones[conf.alcance]] : bp.secciones.filter((s) => conf.diag || !s.diagnostico);
    const elegido = { opciones: bp.opciones, secciones };
    return { bp: elegido, minutos: EA.minutosPara(u, bp, EA.totalReactivos(elegido)) };
  }

  // ---------- Pantalla de configuración ----------
  function pantallaInicio() {
    detener();
    st = null;
    document.body.classList.remove('en-examen');
    const v = variante(conf.v);
    if (conf.alcance >= v.bp.secciones.length) conf.alcance = -1;
    const { bp, minutos } = blueprint();
    const pendiente = EA.store.get(CURSO, null);
    const hayPendiente = pendiente && pendiente.u === u.id && !pendiente.terminado;
    const chipColor = u.confianza === 'oficial' || u.confianza === 'banco' ? 'var(--ea-ok)' : '#b45309';
    const radio = (grupo, valor, actual, titulo, sub) => `
      <label class="ea-op" style="${valor === actual ? 'border-color:var(--ea-ink);background:var(--ea-soft)' : ''}">
        <input type="radio" name="${grupo}" value="${esc(valor)}" ${valor === actual ? 'checked' : ''} class="mt-1">
        <span class="ea-optxt"><span class="block font-bold text-sm">${esc(titulo)}</span>${sub ? `<span class="block text-xs ea-muted mt-0.5">${esc(sub)}</span>` : ''}</span>
      </label>`;

    app.innerHTML = `
      <div class="max-w-3xl mx-auto px-4">
        <a href="aprendizaje.html" class="inline-flex items-center gap-1 text-sm font-bold ea-muted hover:underline mb-6"><span class="material-symbols-outlined text-[18px]">arrow_back</span>Todos los simuladores</a>
        <div class="ea-expediente" style="--c:${u.color}">
        <p class="ea-carpeta-pestana">Expediente ${esc(u.sigla)}</p>
        <div class="ea-pliego">
        ${CLIP}
        <h1 class="ea-serif leading-tight mb-2">Simulador ${esc(u.sigla)}</h1>
        <p class="ea-muted mb-4">${esc(u.nombre)} · ${esc(u.examen)}</p>
        <div class="ea-card p-4 mb-6 text-sm" style="border-left:4px solid ${chipColor}">
          <p class="font-bold mb-1">${esc(EA.CONFIANZA[u.confianza])}</p>
          <p class="ea-muted">${esc(u.nota)} <a class="underline" href="${esc(u.fuente[1])}" target="_blank" rel="noopener noreferrer">Verifica en ${esc(u.fuente[0])}</a>.</p>
          ${u.creditos ? `<p class="ea-muted mt-1">${esc(u.creditos.texto)} <a class="underline" href="${esc(u.creditos.url)}" target="_blank" rel="noopener noreferrer">Canal de YouTube</a></p>` : ''}
        </div>
        ${hayPendiente ? `
          <div class="ea-card p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm"><b>Tienes un examen sin terminar</b> (versión ${esc(pendiente.exam.code)}, ${pendiente.resp.filter((x) => x != null).length} de ${pendiente.exam.items.length} contestadas).</p>
            <span class="flex gap-2"><button class="ea-btn ea-btn-sm" data-accion="continuar">Continuar</button><button class="ea-btn ea-btn-ghost ea-btn-sm" data-accion="descartar">Descartar</button></span>
          </div>` : ''}
        ${u.variantes.length > 1 ? `
          <fieldset class="mb-6"><legend class="font-bold mb-2">${u.modulos ? 'Área de la carrera que buscas' : 'Área o división'}</legend>
            <div class="grid sm:grid-cols-2 gap-2">${u.variantes.map((x) => radio('v', x.id, conf.v, x.nombre, x.modulos && x.modulos.length ? 'Módulos: ' + x.modulos.map((m) => EA.modulosExani[m][0].replace(' (módulo único de 48)', '')).join(' y ') : '')).join('')}</div>
          </fieldset>` : ''}
        <fieldset class="mb-6"><legend class="font-bold mb-2">Modo</legend>
          <div class="grid sm:grid-cols-2 gap-2">
            ${radio('modo', 'simulacro', conf.modo, 'Simulacro', 'Con cronómetro; los resultados se ven al final.')}
            ${radio('modo', 'practica', conf.modo, 'Práctica', 'Sin tiempo; cada respuesta se explica al momento.')}
          </div>
        </fieldset>
        <label class="block mb-6"><span class="font-bold block mb-2">Qué quieres practicar</span>
          <select class="ea-input" name="alcance">
            <option value="-1">Examen completo</option>
            ${v.bp.secciones.map((s, i) => `<option value="${i}" ${i === conf.alcance ? 'selected' : ''}>Solo: ${esc(s.nombre)} (${s.n})</option>`).join('')}
          </select>
        </label>
        ${conf.alcance < 0 && v.bp.secciones.some((s) => s.diagnostico) ? `
          <label class="flex items-start gap-3 mb-6">
            <input type="checkbox" name="diag" class="mt-1" ${conf.diag ? 'checked' : ''}>
            <span><span class="block font-bold text-sm">Agregar inglés diagnóstico (${EA.totalReactivos(v.bp) - EA.requeridos(v.bp)} reactivos)</span>
            <span class="block text-xs ea-muted">El examen real suele incluirlo, pero no cuenta para tu puntaje.</span></span>
          </label>` : ''}
        <div class="ea-card p-4 mb-6">
          <table class="w-full text-sm">
            <caption class="text-left font-bold mb-2">Estructura de este intento</caption>
            <tbody>${bp.secciones.map((s) => `<tr class="border-b border-black/5 dark:border-white/10"><td class="py-1.5">${esc(s.nombre)}${s.diagnostico ? ' <span class="ea-chip">no suma</span>' : ''}</td><td class="py-1.5 text-right font-bold">${s.n}</td></tr>`).join('')}</tbody>
            <tfoot><tr><td class="pt-2 font-bold">Total · ${bp.opciones} opciones por reactivo</td><td class="pt-2 text-right font-bold">${EA.totalReactivos(bp)}</td></tr></tfoot>
          </table>
          ${conf.modo === 'simulacro' ? `<p class="text-xs ea-muted mt-3">Tiempo: ${hora(minutos * 60)} h.</p>` : ''}
        </div>
        <button class="ea-btn w-full py-4 text-base" data-accion="empezar">Generar mi examen</button>
        <p class="text-center text-xs ea-muted mt-2">Cada vez se arma una versión distinta, dando prioridad a preguntas que no has visto.</p>
        <div id="historial" class="mt-10"></div>
        </div>
        </div>
      </div>`;
    pintarHistorial();
  }

  async function pintarHistorial() {
    let lista = [];
    try { lista = (await EA.db.intentos()).filter((i) => i.u === u.id).slice(0, 8); } catch (e) { console.warn(e); }
    const el = document.getElementById('historial');
    if (!el || !lista.length) return;
    el.innerHTML = `<h2 class="font-bold mb-2">Tus últimos intentos</h2><ul class="space-y-2">${lista.map((i) => `
      <li class="ea-card px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>${new Date(i.ts).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })} · versión ${esc(i.code)} · ${i.modo === 'practica' ? 'práctica' : 'simulacro'}</span>
        <b>${i.correctas} aciertos de ${i.total}</b>
      </li>`).join('')}</ul>`;
  }

  async function empezar(boton) {
    if (boton) { boton.disabled = true; boton.textContent = 'Armando tu examen…'; }
    try { await Promise.race([EA.db.sincronizarVistas(), new Promise((r) => setTimeout(r, 2500))]); } catch (e) { console.warn(e); }
    EA.store.set('ea_pref_' + u.id, { v: conf.v, modo: conf.modo, diag: conf.diag });
    const { bp, minutos } = blueprint();
    const exam = EA.crearExamen(bp, EA.newSeed());
    EA.vistas.mark(exam.ids);
    st = {
      u: u.id, v: conf.v, modo: conf.modo, alcance: conf.alcance, diag: conf.diag, exam,
      secciones: bp.secciones.map((s) => ({ nombre: s.nombre, diagnostico: !!s.diagnostico })),
      resp: exam.items.map(() => null), marc: exam.items.map(() => false), i: 0,
      limite: minutos * 60, usado: 0, terminado: false, navAbierto: false
    };
    guardarCurso();
    pantallaExamen();
    arrancar();
    arriba();
  }

  function guardarCurso() {
    if (st && !st.terminado) EA.store.set(CURSO, st);
  }

  function detener() { clearInterval(reloj); reloj = null; }

  function arrancar() {
    detener();
    let ultimo = Date.now();
    reloj = setInterval(() => {
      const ahora = Date.now();
      st.usado += (ahora - ultimo) / 1000;
      ultimo = ahora;
      const el = document.getElementById('reloj');
      if (st.modo === 'simulacro') {
        const resto = st.limite - st.usado;
        if (el) { el.textContent = hora(resto); el.style.color = resto < 300 ? 'var(--ea-bad)' : ''; }
        if (resto <= 0) { terminar(true); return; }
      } else if (el) el.textContent = hora(st.usado);
      if (Math.floor(st.usado) % 5 === 0) guardarCurso();
    }, 1000);
  }

  // ---------- Examen ----------
  function opciones(it, idx, revisar) {
    const elegida = st.resp[idx];
    const conFeedback = revisar || (st.modo === 'practica' && elegida != null);
    return it.o.map((texto, k) => {
      let clase = '';
      if (conFeedback && k === it.c) clase = 'ok';
      else if (conFeedback && k === elegida) clase = 'mal';
      return `<button type="button" class="ea-op ${clase}" data-accion="responder" data-k="${k}" aria-pressed="${elegida === k}" ${conFeedback ? 'disabled' : ''}>
        <span class="ea-letra">${LETRAS[k]}</span><span class="ea-optxt">${texto}</span>${conFeedback && k === it.c ? '<span class="material-symbols-outlined text-[20px]" aria-label="Respuesta correcta">check</span>' : ''}${conFeedback && k === elegida && k !== it.c ? '<span class="material-symbols-outlined text-[20px]" aria-label="Tu respuesta, incorrecta">close</span>' : ''}</button>`;
    }).join('');
  }

  function pantallaExamen() {
    document.body.classList.add('en-examen');
    const n = st.exam.items.length;
    const i = st.i;
    const it = st.exam.items[i];
    const sec = st.secciones[it.sec];
    const hechas = st.resp.filter((x) => x != null).length;
    const respondida = st.resp[i] != null;

    app.innerHTML = `
      <div class="max-w-6xl mx-auto px-4">
        <div class="ea-card px-4 py-3 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 sticky top-[4.5rem] md:top-24 z-30">
          <span class="font-bold text-sm">${esc(u.sigla)}</span>
          <span class="ea-chip" title="Código de tu versión de examen">Versión ${esc(st.exam.code)}</span>
          <span class="flex items-center gap-1 text-sm font-bold tabular-nums"><span class="material-symbols-outlined text-[18px]">timer</span><span id="reloj">${hora(st.modo === 'simulacro' ? st.limite - st.usado : st.usado)}</span></span>
          <span class="text-xs ea-muted">${hechas}/${n} contestadas</span>
          <span class="ml-auto flex gap-2">
            <button class="ea-btn ea-btn-ghost ea-btn-sm" data-accion="nav" aria-expanded="${st.navAbierto}"><span class="material-symbols-outlined text-[18px]">grid_view</span>Reactivos</button>
            <button class="ea-btn ea-btn-sm" data-accion="terminar">Terminar</button>
          </span>
          <div class="ea-barra w-full"><i style="width:${(hechas / n) * 100}%;background:var(--ea-ink)"></i></div>
        </div>
        ${st.navAbierto ? `<div class="ea-card p-4 mb-4">
            ${st.secciones.map((s, k) => `<p class="text-xs font-bold ea-muted mt-2 mb-1">${esc(s.nombre)}</p><div class="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5">${st.exam.items.map((x, j) => x.sec !== k ? '' : `<button class="ea-num ${st.resp[j] != null ? 'hecha' : ''} ${st.marc[j] ? 'marcada' : ''} ${j === i ? 'actual' : ''}" data-accion="ir" data-j="${j}" aria-label="Reactivo ${j + 1}${st.resp[j] != null ? ', contestado' : ''}${st.marc[j] ? ', marcado' : ''}">${j + 1}</button>`).join('')}</div>`).join('')}
          </div>` : ''}
        <div class="${it.lec ? 'grid lg:grid-cols-2 gap-4 items-start' : 'max-w-3xl mx-auto'}">
          ${it.lec ? `<article class="ea-pliego amarilla rayada lg:sticky lg:top-52 lg:max-h-[65vh] overflow-y-auto"><p class="ea-anotacion mb-1">Lee con calma</p><h2 class="ea-serif text-3xl font-semibold mb-3">${esc(it.lec.titulo)}</h2><div class="ea-lectura">${esc(it.lec.texto)}</div></article>` : ''}
          <section class="ea-pliego rayada ea-hoja-examen" aria-live="polite">
            <div class="ea-hoja-cab"><p class="ea-mano">${esc(sec.nombre)}</p><p class="ea-mano">Reactivo ${i + 1} de ${n}</p></div>
            <div class="flex justify-end -mt-2 mb-2"><button type="button" class="ea-anotar" data-accion="anotar">${EA.iconoNota || ''}Anotar duda</button></div>
            <div class="ea-enunciado font-medium mb-3">${it.q}</div>
            ${it.fig ? `<div class="mb-4">${it.fig}</div>` : ''}
            <div class="space-y-2">${opciones(it, i, false)}</div>
            ${st.modo === 'practica' && respondida ? `<div class="mt-4 p-4 rounded-2xl" style="background:var(--ea-soft)"><p class="font-bold text-sm mb-1">${st.resp[i] === it.c ? '¡Correcto!' : 'La respuesta correcta es ' + LETRAS[it.c] + '.'}</p>${it.e ? `<p class="text-sm ea-muted">${it.e}</p>` : ''}</div>` : ''}
            <div class="ea-pasos flex flex-wrap justify-between gap-2 mt-5">
              <button class="ea-btn ea-btn-ghost" data-accion="antes" ${i === 0 ? 'disabled' : ''}><span class="material-symbols-outlined text-[18px]">chevron_left</span>Anterior</button>
              <button class="ea-btn ea-btn-ghost" data-accion="marcar" aria-pressed="${st.marc[i]}"><span class="material-symbols-outlined text-[18px]">flag</span>${st.marc[i] ? 'Marcada' : 'Marcar'}</button>
              ${i === n - 1 ? '<button class="ea-btn" data-accion="terminar">Terminar</button>' : '<button class="ea-btn" data-accion="despues">Siguiente<span class="material-symbols-outlined text-[18px]">chevron_right</span></button>'}
            </div>
          </section>
        </div>
      </div>`;
  }

  function responder(k) {
    const i = st.i;
    if (st.modo === 'practica' && st.resp[i] != null) return;
    if (k < 0 || k >= st.exam.items[i].o.length) return;
    st.resp[i] = k;
    guardarCurso();
    const y = window.scrollY;
    pantallaExamen();
    window.scrollTo(0, y);
  }

  function ir(j, animar) {
    const antes = st.i;
    st.i = Math.min(Math.max(j, 0), st.exam.items.length - 1);
    guardarCurso();
    pantallaExamen();
    arriba();
    if (animar && st.i !== antes) deslizarHoja(st.i > antes ? 1 : -1);
  }

  // ---------- Apuntes: de la pregunta a la guía ----------
  const TEMAS = { lectura: 'Comprensión lectora', redaccion: 'Redacción y gramática', vocabulario: 'Vocabulario y analogías', razonamiento: 'Razonamiento', blandas: 'Habilidades y decisiones', abstracto: 'Razonamiento abstracto', aritmetica: 'Aritmética', algebra: 'Álgebra', geometria: 'Geometría', trigonometria: 'Trigonometría', analitica: 'Geometría analítica', calculo: 'Cálculo', probabilidad: 'Probabilidad y estadística', financieras: 'Matemáticas financieras', fisica: 'Física', quimica: 'Química', biologia: 'Biología', salud: 'Salud', historia_mx: 'Historia de México', historia_un: 'Historia universal', geografia: 'Geografía', civica: 'Formación cívica', economia: 'Economía', derecho: 'Derecho', administracion: 'Administración', psicologia: 'Psicología', filosofia: 'Filosofía', literatura: 'Literatura', arte: 'Arte', ingles: 'Inglés' };
  function temaDe(it) {
    const m = it.materia === 'espanol' ? 'redaccion' : it.materia === 'lectura_en' ? 'ingles' : it.materia;
    if (TEMAS[m]) return m;
    // El banco de la UV no separa materias: se usa el nombre de la sección.
    const s = st.secciones[it.sec].nombre.toLowerCase();
    return /ingl/.test(s) ? 'ingles' : /lectora/.test(s) ? 'lectura' : /redacci/.test(s) ? 'redaccion' : /matem/.test(s) ? 'algebra' : null;
  }
  const guia = (m) => 'libro.html?u=' + u.id + (m ? '#' + m : '');

  function porRepasar() {
    const g = {};
    st.exam.items.forEach((it, i) => {
      const m = temaDe(it);
      if (!m || st.secciones[it.sec].diagnostico) return;
      g[m] = g[m] || { m, ok: 0, total: 0 };
      g[m].total++;
      if (st.resp[i] === it.c) g[m].ok++;
    });
    return Object.values(g).filter((x) => x.ok / x.total < 0.7).sort((a, b) => a.ok / a.total - b.ok / b.total).slice(0, 6);
  }

  function repaso() {
    const temas = porRepasar();
    if (!temas.length) return '';
    return `<div class="mb-8"><div class="flex flex-wrap items-center gap-2 mb-4"><h2 class="font-bold mr-auto">Qué repasar</h2>
        <button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-accion="guardar-repaso">${EA.iconoNota || ''}Guardar en mis apuntes</button></div>
      <ul class="ea-repaso">${temas.map((x, k) => `<li class="ea-post ea-nota" style="--giro:${[-1.2, 0.8, -0.5, 1.1][k % 4]}deg"><p class="ea-manuscrita">${TEMAS[x.m]}</p><p>${x.ok} de ${x.total} aciertos</p><a href="${guia(x.m)}">Estudiar este tema</a></li>`).join('')}</ul></div>`;
  }

  function anotarDuda() {
    const it = st.exam.items[st.i];
    const m = temaDe(it);
    EA.apuntes?.nueva({
      texto: plano(it.q).slice(0, 240) + '\n\nMi duda: ',
      color: 'azul',
      etiqueta: 'Duda · ' + u.sigla + (m ? ' · ' + TEMAS[m] : ''),
      enlace: guia(m)
    });
  }

  function guardarRepaso(boton) {
    EA.apuntes?.guardar({
      texto: 'Repasar (' + u.sigla + '):\n' + porRepasar().map((x) => '• ' + TEMAS[x.m] + ' — ' + x.ok + '/' + x.total).join('\n'),
      color: 'verde',
      etiqueta: 'Resultado del simulacro ' + u.sigla,
      enlace: guia()
    });
    boton.disabled = true;
    boton.textContent = 'Guardado en tus apuntes';
  }

  // ---------- Resultados ----------
  function calcular() {
    const porSec = st.secciones.map((s) => ({ nombre: s.nombre, diagnostico: s.diagnostico, ok: 0, total: 0 }));
    st.exam.items.forEach((it, i) => {
      porSec[it.sec].total++;
      if (st.resp[i] === it.c) porSec[it.sec].ok++;
    });
    const cuentan = porSec.filter((s) => !s.diagnostico);
    const base = cuentan.length ? cuentan : porSec;
    return {
      porSec,
      correctas: base.reduce((a, s) => a + s.ok, 0),
      total: base.reduce((a, s) => a + s.total, 0),
      contestadas: st.resp.filter((x) => x != null).length
    };
  }

  async function terminar(porTiempo) {
    if (!st || st.terminado) return;
    const faltan = st.resp.filter((x) => x == null).length;
    if (!porTiempo && !window.confirm(faltan ? 'Te faltan ' + faltan + ' reactivos sin contestar. ¿Terminar el examen?' : '¿Terminar el examen y ver tus resultados?')) return;
    detener();
    st.terminado = true;
    st.porTiempo = !!porTiempo;
    st.navAbierto = false;
    EA.store.remove(CURSO);
    const r = calcular();
    st.res = r;
    st.filtro = 'todas';
    pantallaResultados();
    arriba();
    try {
      await EA.db.guardarIntento({
        u: st.u, v: st.v, modo: st.modo, code: st.exam.code, seed: st.exam.seed,
        total: r.total, correctas: r.correctas, contestadas: r.contestadas, duracion: Math.round(st.usado),
        secciones: r.porSec.map((s) => [s.nombre, s.ok, s.total, s.diagnostico]),
        detalle: st.exam.items.map((it, i) => ({ id: it.id, q: plano(it.q), o: it.o.map(plano), c: it.c, r: st.resp[i] }))
      });
      const el = document.getElementById('guardado');
      if (el) el.innerHTML = EA.db.usuario() ? 'Intento guardado en tu cuenta.' : 'Intento guardado en este dispositivo. <a class="underline" href="cuenta.html">Crea una cuenta</a> para conservar tu historial.';
      avisarInsignias();
    } catch (e) {
      const el = document.getElementById('guardado');
      if (el) el.textContent = 'El intento quedó en este dispositivo y se subirá a tu cuenta cuando haya conexión. (' + e.message + ')';
    }
  }

  /* Insignias que aún no se habían anunciado en este dispositivo. */
  async function avisarInsignias() {
    const u = EA.db.usuario();
    if (!u) return;
    try {
      const r = await EA.db.progreso();
      if (!r) return;
      const clave = 'ea_insignias:' + u.id;
      const vistas = EA.store.get(clave, []);
      const nuevas = r.insignias.filter((i) => i.ganada && !vistas.includes(i.id) && EA.perfil.INSIGNIAS[i.id]);
      EA.store.set(clave, r.insignias.filter((i) => i.ganada).map((i) => i.id));
      const el = document.getElementById('guardado');
      if (!el || !nuevas.length) return;
      el.insertAdjacentHTML('afterend', `<div class="mt-3 text-sm"><p class="font-bold">${nuevas.length > 1 ? 'Insignias nuevas' : 'Insignia nueva'}</p><p class="flex flex-wrap justify-center gap-3 mt-1">${nuevas.map((i) => `<span class="flex items-center gap-1">${EA.perfil.medalla(i.id, true, '2.4rem')}${esc(EA.perfil.INSIGNIAS[i.id][0])}</span>`).join('')}</p><a class="underline" href="cuenta.html">Ver mis insignias</a></div>`);
    } catch (e) {
      console.warn(e);
    }
  }

  function pantallaResultados() {
    document.body.classList.remove('en-examen');
    const r = st.res;
    const pct = r.total ? Math.round((r.correctas / r.total) * 100) : 0;
    const color = (p) => (p >= 70 ? 'var(--ea-ok)' : p >= 50 ? '#d97706' : 'var(--ea-bad)');
    const filtrar = (it, i) => st.filtro === 'todas' || (st.filtro === 'errores' && st.resp[i] != null && st.resp[i] !== it.c) || (st.filtro === 'blanco' && st.resp[i] == null) || (st.filtro === 'marcadas' && st.marc[i]);
    const lista = st.exam.items.map((it, i) => [it, i]).filter((x) => filtrar(x[0], x[1]));
    let lecturaPrevia = null;

    app.innerHTML = `
      <div class="max-w-3xl mx-auto px-4">
        <div class="ea-pliego mb-6 text-center">
          ${CLIP}
          <span class="ea-suelto">${EA.mascota ? EA.mascota(r.correctas * 2 >= r.total ? 'celebra' : 'lee') : ''}</span>
          <p class="text-xs font-bold ea-muted uppercase tracking-widest">${st.porTiempo ? 'Se acabó el tiempo' : 'Resultado'} · ${esc(u.sigla)} · versión ${esc(st.exam.code)}</p>
          <p class="my-2"><span class="ea-calificacion" style="--c:${color(pct)}">${pct}%</span></p>
          <p class="font-bold">${r.correctas} aciertos de ${r.total}</p>
          <p class="text-sm ea-muted">${r.contestadas} contestadas · ${hora(st.usado)} de tiempo</p>
          <p class="text-xs ea-muted mt-1">Porcentaje de práctica; no es el puntaje oficial de la universidad.</p>
          <p id="guardado" class="text-xs ea-muted mt-2" role="status">Guardando…</p>
          <div class="flex flex-wrap justify-center gap-2 mt-4">
            <button class="ea-btn" data-accion="otra"><span class="material-symbols-outlined text-[18px]">shuffle</span>Nuevo examen (otra versión)</button>
            <button class="ea-btn ea-btn-ghost" data-accion="inicio">Cambiar configuración</button>
          </div>
        </div>
        <div class="ea-card p-5 mb-6">
          <h2 class="font-bold mb-3">Por sección</h2>
          ${r.porSec.map((s) => { const p = s.total ? Math.round((s.ok / s.total) * 100) : 0; return `<div class="mb-3"><p class="flex justify-between text-sm mb-1"><span>${esc(s.nombre)}${s.diagnostico ? ' <span class="ea-chip">no suma</span>' : ''}</span><b>${s.ok}/${s.total}</b></p><div class="ea-barra"><i style="width:${p}%;background:${color(p)}"></i></div></div>`; }).join('')}
        </div>
        ${repaso()}
        <div class="flex flex-wrap items-center gap-2 mb-3">
          <h2 class="font-bold mr-auto">Revisión</h2>
          ${[['todas', 'Todas'], ['errores', 'Errores'], ['blanco', 'Sin contestar'], ['marcadas', 'Marcadas']].map(([k, t]) => `<button class="ea-btn ea-btn-sm ${st.filtro === k ? '' : 'ea-btn-ghost'}" data-accion="filtro" data-f="${k}">${t}</button>`).join('')}
        </div>
        ${lista.length ? '' : '<p class="ea-muted text-sm">No hay reactivos en este filtro.</p>'}
        <ol class="space-y-6">${lista.map(([it, i]) => {
          const nueva = it.lec && it.lec.id !== lecturaPrevia;
          if (it.lec) lecturaPrevia = it.lec.id;
          const bien = st.resp[i] === it.c;
          return `<li class="ea-pliego rayada" style="content-visibility:auto;contain-intrinsic-size:auto 420px">
            <span class="ea-marca-margen" style="color:${bien ? 'var(--ea-ok)' : 'var(--ea-bad)'}" aria-hidden="true">${bien ? '✓' : st.resp[i] == null ? '—' : '✗'}</span>
            <p class="text-xs font-bold ea-muted uppercase tracking-widest mb-2">${i + 1}. ${esc(st.secciones[it.sec].nombre)} ${st.resp[i] == null ? '· sin contestar' : ''}</p>
            ${nueva ? `<details class="mb-3"><summary class="cursor-pointer text-sm font-bold">Ver lectura: ${esc(it.lec.titulo)}</summary><div class="ea-lectura mt-2">${esc(it.lec.texto)}</div></details>` : ''}
            <div class="ea-enunciado font-medium mb-3">${it.q}</div>
            ${it.fig ? `<div class="mb-3">${it.fig}</div>` : ''}
            <div class="space-y-2">${opciones(it, i, true)}</div>
            ${it.e ? `<p class="text-sm ea-muted mt-3"><b>Explicación:</b> ${it.e}</p>` : ''}
          </li>`;
        }).join('')}</ol>
      </div>`;
  }

  // ---------- Eventos ----------
  app.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.name === 'v') conf.v = t.value;
    else if (t.name === 'modo') conf.modo = t.value;
    else if (t.name === 'alcance') conf.alcance = Number(t.value);
    else if (t.name === 'diag') conf.diag = t.checked;
    else return;
    const y = window.scrollY;
    pantallaInicio();
    window.scrollTo(0, y);
  });

  app.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-accion]');
    if (!b) return;
    const a = b.dataset.accion;
    if (a === 'empezar') empezar(b);
    else if (a === 'continuar') {
      st = EA.store.get(CURSO, null);
      if (!st) { pantallaInicio(); return; }
      pantallaExamen();
      arrancar();
    } else if (a === 'descartar') { EA.store.remove(CURSO); pantallaInicio(); }
    else if (a === 'responder') responder(Number(b.dataset.k));
    else if (a === 'antes') ir(st.i - 1, ev.detail > 0);
    else if (a === 'despues') ir(st.i + 1, ev.detail > 0);
    else if (a === 'ir') { st.navAbierto = false; ir(Number(b.dataset.j), ev.detail > 0); }
    else if (a === 'nav') { st.navAbierto = !st.navAbierto; pantallaExamen(); }
    else if (a === 'marcar') { st.marc[st.i] = !st.marc[st.i]; guardarCurso(); const y = window.scrollY; pantallaExamen(); window.scrollTo(0, y); }
    else if (a === 'terminar') terminar(false);
    else if (a === 'anotar') anotarDuda();
    else if (a === 'guardar-repaso') guardarRepaso(b);
    else if (a === 'otra') { conf = { v: st.v, modo: st.modo, alcance: st.alcance, diag: !!st.diag }; empezar(b); }
    else if (a === 'inicio') { pantallaInicio(); arriba(); }
    else if (a === 'filtro') { st.filtro = b.dataset.f; const y = window.scrollY; const g = document.getElementById('guardado').innerHTML; pantallaResultados(); document.getElementById('guardado').innerHTML = g; window.scrollTo(0, y); }
  });

  document.addEventListener('keydown', (ev) => {
    if (!st || st.terminado || !document.body.classList.contains('en-examen') || ev.ctrlKey || ev.metaKey || ev.altKey || document.querySelector('dialog[open]')) return;
    const k = ev.key.toLowerCase();
    const letra = 'abcde'.indexOf(k);
    const num = '12345'.indexOf(k);
    if (k.length === 1 && (letra >= 0 || num >= 0)) responder(letra >= 0 ? letra : num);
    else if (ev.key === 'ArrowRight') ir(st.i + 1);
    else if (ev.key === 'ArrowLeft') ir(st.i - 1);
  });

  window.addEventListener('beforeunload', guardarCurso);

  pantallaInicio();
})();
