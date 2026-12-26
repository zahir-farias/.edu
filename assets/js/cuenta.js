/* Cuenta del alumno: registro, perfil, historial de simulacros y privacidad. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const db = EA.db;
  const app = document.getElementById('cuenta');
  let pestana = location.hash === '#registro' ? 'registro' : 'entrar';
  let dibujado; // id del usuario que está en pantalla

  const opciones = (sel) => '<option value="">Aún no lo decido</option>' + EA.universidades.filter((u) => u.id !== 'exani')
    .map((u) => `<option value="${u.id}" ${u.id === sel ? 'selected' : ''}>${esc(u.nombre)}</option>`).join('') + `<option value="exani" ${sel === 'exani' ? 'selected' : ''}>Otra (EXANI-II)</option>`;

  const campo = (id, etiqueta, attrs) => `<label class="block text-sm font-bold" for="${id}">${etiqueta}<input id="${id}" name="${id}" class="ea-input mt-1 font-normal" ${attrs}></label>`;

  const avisoModo = () => db.modo === 'local'
    ? '<p class="ea-card p-4 text-sm mb-4"><b>Cuenta en este dispositivo.</b> La base de datos en la nube todavía no está conectada: tu perfil e historial se guardan solo en este navegador.</p>'
    : db.error ? '<p class="ea-card p-4 text-sm mb-4" style="color:var(--ea-bad)">No hay conexión con la base de datos. Intenta más tarde.</p>' : '';

  function formularios() {
    const registro = pestana === 'registro';
    app.innerHTML = `
      <div class="max-w-md mx-auto">
        ${avisoModo()}
        <div class="flex gap-2 mb-4" role="tablist">
          <button type="button" role="tab" aria-selected="${!registro}" class="ea-btn grow ${registro ? 'ea-btn-ghost' : ''}" data-pestana="entrar">Iniciar sesión</button>
          <button type="button" role="tab" aria-selected="${registro}" class="ea-btn grow ${registro ? '' : 'ea-btn-ghost'}" data-pestana="registro">Crear cuenta</button>
        </div>
        <form id="acceso" class="ea-card ea-cinta p-5 md:p-6 space-y-4" novalidate>
          ${registro ? campo('nombre', 'Nombre o apodo', 'autocomplete="nickname" maxlength="40" required') : ''}
          ${campo('email', 'Correo', 'type="email" autocomplete="email" required')}
          ${campo('password', 'Contraseña', `type="password" minlength="8" autocomplete="${registro ? 'new-password' : 'current-password'}" required`)}
          ${registro ? `
          <label class="block text-sm font-bold" for="universidad">¿A qué universidad quieres entrar?<select id="universidad" name="universidad" class="ea-input mt-1 font-normal">${opciones('')}</select></label>
          ${campo('carrera', 'Carrera (opcional)', 'maxlength="80"')}
          <div class="sr-only" aria-hidden="true"><label>No llenes este campo<input type="text" name="referencia" tabindex="-1" autocomplete="off"></label></div>
          <label class="flex gap-2 text-sm"><input type="checkbox" name="edad" required class="mt-1">Tengo 13 años o más y, si soy menor de edad, tengo permiso de mi madre, padre o tutor.</label>
          <label class="flex gap-2 text-sm"><input type="checkbox" name="privacidad" required class="mt-1"><span>Leí y acepto el <a class="underline" href="#privacidad">aviso de privacidad</a>.</span></label>` : ''}
          <p id="mensaje" class="text-sm" role="alert"></p>
          <button class="ea-btn w-full" type="submit">${registro ? 'Crear mi cuenta' : 'Entrar'}</button>
        </form>
      </div>`;
    if (registro) db.prepararRegistro().catch(() => {});
  }

  const PESTANAS = [['avance', 'Mi avance'], ['personalizar', 'Personalizar'], ['insignias', 'Insignias'], ['coleccion', 'Mi colección']];
  let vista = 'avance';
  let logros = null; // { insignias, objetos } de la base de datos

  const ganadas = () => (logros ? logros.insignias.filter((i) => i.ganada).map((i) => i.id) : []);
  const tengo = (id) => !!logros && logros.objetos.includes(id);

  function faltanDias(fecha) {
    if (!fecha) return '';
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const n = Math.round((new Date(fecha + 'T00:00:00') - hoy) / 86400000);
    return n > 1 ? `Faltan ${n} días para tu examen` : n === 1 ? 'Tu examen es mañana' : n === 0 ? 'Hoy es tu examen. ¡Éxito!' : '';
  }

  /* Tarjeta de perfil: así te ven (más los datos que solo ves tú). */
  function tarjeta(u) {
    const P = EA.perfil;
    const uni = EA.universidad(u.universidad);
    const faltan = faltanDias(u.fecha_examen);
    return `
      ${P.avatar(u, { tam: '8rem', quieto: false })}
      <p class="text-xl font-bold break-words mt-3">${esc(u.nombre)}</p>
      ${u.titulo ? `<p><span class="ea-chip">${esc(P.titulo(u.titulo))}</span></p>` : ''}
      ${u.frase ? `<p class="ea-frase mt-2">“${esc(u.frase)}”</p>` : ''}
      ${u.destacadas.length ? `<div class="flex justify-center gap-2 mt-2">${u.destacadas.map((d) => P.medalla(d, true, '2.6rem')).join('')}</div>` : ''}
      ${uni ? `<p class="text-sm ea-muted mt-2">Meta: ${esc(uni.sigla)}${u.carrera ? ' · ' + esc(u.carrera) : ''}</p>` : ''}
      ${faltan ? `<p class="text-sm font-bold mt-1">${faltan}</p>` : ''}
      <p class="text-xs ea-muted break-all mt-2">${esc(u.email)}${u.rol !== 'alumno' ? ' · <span class="ea-chip">' + esc(u.rol) + '</span>' : ''}</p>`;
  }

  const muestras = (nombre, lista, elegido) => Object.entries(lista).map(([id, [texto, hex]]) => `<label title="${texto}"><input type="radio" name="${nombre}" value="${id}" ${id === elegido ? 'checked' : ''} aria-label="${texto}"><span class="opcion redonda"><span class="muestra" style="background:${hex}"></span></span></label>`).join('');
  const chips = (nombre, lista, elegido) => lista.map(([id, texto]) => `<label><input type="radio" name="${nombre}" value="${esc(id)}" ${id === elegido ? 'checked' : ''}><span class="opcion">${texto}</span></label>`).join('');
  const grupo = (titulo, html, ayuda) => `<fieldset class="ea-elegir"><legend>${titulo}</legend>${html}${ayuda ? `<p class="text-xs ea-muted w-full">${ayuda}</p>` : ''}</fieldset>`;

  function formularioPerfil(u) {
    const P = EA.perfil;
    const propios = (tipo) => Object.entries(P.OBJETOS).filter(([id, o]) => o.tipo === tipo && tengo(id)).map(([id, o]) => [id, o.nombre]);
    const titulos = ganadas();
    const ayudaObjetos = '<a class="underline" href="comunidad.html#eventos">Consigue más en los eventos de la comunidad</a>.';
    return `
      <form id="perfil" class="ea-card ea-cinta p-5 md:p-6 space-y-5">
        <div class="grid gap-3 sm:grid-cols-2">
          ${campo('nombre', 'Nombre o apodo', `value="${esc(u.nombre)}" maxlength="40" required`)}
          ${campo('frase', 'Tu frase', `value="${esc(u.frase)}" maxlength="120" placeholder="Voy por mi lugar en…"`)}
        </div>
        ${logros ? `
        ${grupo('Postura', chips('pose', Object.entries(P.POSES), u.pose))}
        ${grupo('Color', muestras('color', P.COLORES, u.color))}
        ${grupo('Fondo', muestras('fondo', P.FONDOS, u.fondo))}
        ${grupo('Accesorio', chips('accesorio', [['', 'Ninguno']].concat(propios('accesorio')), u.accesorio), ayudaObjetos)}
        ${grupo('Marco', chips('marco', [['', 'Ninguno']].concat(propios('marco')), u.marco))}
        <label class="block text-sm font-bold" for="titulo">Título bajo tu nombre<select id="titulo" name="titulo" class="ea-input mt-1 font-normal"><option value="">Sin título</option>${titulos.map((id) => `<option value="${id}" ${id === u.titulo ? 'selected' : ''}>${esc(P.titulo(id))}</option>`).join('')}</select></label>
        <fieldset class="ea-elegir"><legend>Insignias destacadas (máximo 3)</legend>${titulos.length ? titulos.map((id) => `<label><input type="checkbox" name="destacadas" value="${id}" ${u.destacadas.includes(id) ? 'checked' : ''}><span class="opcion">${P.medalla(id, true, '1.6rem')}${esc(P.INSIGNIAS[id]?.[0])}</span></label>`).join('') : '<p class="text-sm ea-muted">Aún no tienes insignias.</p>'}</fieldset>` : ''}
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="block text-sm font-bold" for="universidad">Universidad meta<select id="universidad" name="universidad" class="ea-input mt-1 font-normal">${opciones(u.universidad)}</select></label>
          ${campo('carrera', 'Carrera', `value="${esc(u.carrera)}" maxlength="80"`)}
          ${campo('fecha_examen', 'Fecha de tu examen (solo la ves tú)', `type="date" value="${esc(u.fecha_examen || '')}"`)}
        </div>
        <label class="flex gap-2 text-sm"><input type="checkbox" name="mostrar_universidad" ${u.mostrar_universidad ? 'checked' : ''} class="mt-1">Mostrar mi universidad meta a otros alumnos en la comunidad.</label>
        <p id="mensaje" class="text-sm" role="status"></p>
        <button class="ea-btn w-full sm:w-auto" type="submit">Guardar cambios</button>
      </form>`;
  }

  const sinNube = '<p class="ea-card p-5">Las insignias y los objetos se guardan con la base de datos en la nube, que ahora no está disponible.</p>';

  function insigniasHtml() {
    if (!logros) return sinNube;
    const P = EA.perfil;
    return `<p class="mb-3 text-sm ea-muted">Llevas ${ganadas().length} de ${logros.insignias.length}. Se quedan contigo para siempre.</p>
      <ul class="grid gap-3 sm:grid-cols-2">${logros.insignias.map((i) => {
        const d = P.INSIGNIAS[i.id];
        if (!d) return '';
        return `<li class="ea-card p-4 flex gap-3 items-center">${P.medalla(i.id, !!i.ganada, '3.4rem')}<div class="min-w-0 grow">
          <p class="font-bold">${esc(d[0])}</p><p class="text-xs ea-muted">${esc(d[1])}</p>
          ${i.ganada ? `<p class="text-xs mt-1">Ganada el ${new Date(i.ganada).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })}</p>` : `<div class="ea-barra mt-2" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${i.meta}" aria-valuenow="${i.valor}"><i style="width:${Math.round((i.valor / i.meta) * 100)}%;background:var(--ea-accent)"></i></div><p class="text-xs ea-muted mt-1">${i.valor} de ${i.meta}</p>`}
        </div></li>`;
      }).join('')}</ul>`;
  }

  function coleccionHtml(u) {
    if (!logros) return sinNube;
    const P = EA.perfil;
    return `<p class="mb-3 text-sm ea-muted">Objetos especiales que solo se consiguen en los <a class="underline" href="comunidad.html#eventos">eventos de la comunidad</a>.</p>
      <ul class="grid grid-cols-2 sm:grid-cols-3 gap-3">${Object.entries(P.OBJETOS).map(([id, o]) => {
        const mio = tengo(id);
        const puesto = u[o.tipo] === id;
        const muestra = Object.assign({}, u, o.tipo === 'marco' ? { marco: id } : { accesorio: id });
        return `<li class="ea-card p-4 text-center space-y-2">
          <div class="py-2"${mio ? '' : ' style="filter:grayscale(1);opacity:.45"'}>${P.avatar(muestra, { tam: '5rem' })}</div>
          <p class="text-sm font-bold">${esc(o.nombre)}</p>
          ${mio ? `<button type="button" class="ea-btn ea-btn-sm ${puesto ? 'ea-btn-ghost' : ''}" data-poner="${id}" data-tipo="${o.tipo}">${puesto ? 'Quitar' : 'Usar'}</button>` : '<p class="text-xs ea-muted">Aún no lo tienes</p>'}
        </li>`;
      }).join('')}</ul>`;
  }

  function panel(u) {
    app.innerHTML = `
      ${avisoModo()}
      <div class="grid gap-5 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div class="space-y-4">
          <div id="tarjeta" class="ea-card ea-cinta p-5 text-center">${tarjeta(u)}</div>
          <div class="ea-card p-5 space-y-2">
            <button type="button" class="ea-btn ea-btn-ghost w-full" data-accion="salir">Cerrar sesión</button>
            <button type="button" class="ea-btn ea-btn-ghost w-full" data-accion="exportar">Descargar mis datos</button>
            <details class="text-sm"><summary class="cursor-pointer font-bold py-1" style="color:var(--ea-bad)">Eliminar mi cuenta</summary>
              <p class="ea-muted my-2">Se borran tu perfil, historial, mensajes, insignias y objetos. No se puede deshacer. Escribe ELIMINAR para confirmar.</p>
              <input id="confirmar" class="ea-input" autocomplete="off" aria-label="Escribe ELIMINAR">
              <button type="button" class="ea-btn ea-btn-sm mt-2" data-accion="eliminar">Eliminar definitivamente</button>
              <p id="mensaje-eliminar" class="mt-1" role="alert"></p>
            </details>
          </div>
        </div>
        <section class="min-w-0">
          <div class="ea-pestanas" role="tablist">${PESTANAS.map(([id, t]) => `<button type="button" role="tab" data-vista="${id}" aria-selected="${id === vista}" class="ea-btn ea-btn-sm ${id === vista ? '' : 'ea-btn-ghost'}">${t}</button>`).join('')}</div>
          <div id="vista" role="tabpanel"></div>
        </section>
      </div>`;
    pintaVista();
    cargarLogros(u);
  }

  function pintaVista() {
    const u = db.usuario();
    const el = document.getElementById('vista');
    if (!u || !el) return;
    app.querySelectorAll('[data-vista]').forEach((b) => {
      b.setAttribute('aria-selected', b.dataset.vista === vista);
      b.classList.toggle('ea-btn-ghost', b.dataset.vista !== vista);
    });
    if (vista === 'personalizar') el.innerHTML = formularioPerfil(u);
    else if (vista === 'insignias') el.innerHTML = insigniasHtml();
    else if (vista === 'coleccion') el.innerHTML = coleccionHtml(u);
    else {
      el.innerHTML = '<div id="historial"><p class="ea-muted">Cargando historial…</p></div>';
      historial(u);
    }
  }

  async function cargarLogros(u) {
    let r = null;
    try {
      r = await db.progreso();
    } catch (e) {
      console.warn(e);
    }
    if (db.usuario()?.id !== u.id) return;
    const teniaDatos = !!logros;
    logros = r;
    // No se repinta el historial ya cargado ni un formulario que ya se está llenando.
    if (vista !== 'avance' && !(vista === 'personalizar' && (teniaDatos || !r))) pintaVista();
  }

  function repintaTarjeta() {
    const el = document.getElementById('tarjeta');
    if (el && db.usuario()) el.innerHTML = tarjeta(db.usuario());
  }

  const porciento = (i) => (i.total ? Math.round((i.correctas / i.total) * 100) : 0);

  async function historial(u) {
    let lista;
    try {
      lista = await db.intentos();
    } catch (e) {
      lista = null;
    }
    const el = document.getElementById('historial');
    if (!el || db.usuario()?.id !== u.id) return;
    if (!lista) { el.innerHTML = '<p>No se pudo cargar el historial.</p>'; return; }
    if (!lista.length) {
      el.innerHTML = `<p class="ea-card p-5">Todavía no tienes simulacros guardados. <a class="underline font-bold" href="${EA.universidad(u.universidad) ? 'simulador.html?u=' + u.universidad : 'aprendizaje.html'}">Haz el primero</a>.</p>`;
      return;
    }
    // Puntaje por sección acumulado, para señalar qué repasar.
    const secciones = {};
    lista.forEach((i) => (i.secciones || []).forEach(([n, ok, total, diagnostico]) => {
      if (diagnostico) return;
      const s = (secciones[n] = secciones[n] || [0, 0]);
      s[0] += ok; s[1] += total;
    }));
    const debiles = Object.entries(secciones).filter(([, [, t]]) => t >= 5).map(([n, [ok, t]]) => [n, Math.round((ok / t) * 100)]).sort((a, b) => a[1] - b[1]).slice(0, 3);
    const promedio = Math.round(lista.reduce((s, i) => s + porciento(i), 0) / lista.length);

    el.innerHTML = `
      <div class="grid grid-cols-3 gap-3 mb-4">
        ${[['Simulacros', lista.length], ['Promedio', promedio + ' %'], ['Mejor', Math.max.apply(null, lista.map(porciento)) + ' %']].map(([t, v]) => `<div class="ea-card p-4 text-center"><p class="text-2xl font-bold">${v}</p><p class="text-xs ea-muted">${t}</p></div>`).join('')}
      </div>
      ${debiles.length ? `<div class="ea-card p-5 mb-4"><h3 class="font-bold mb-3">Para repasar</h3>${debiles.map(([n, p]) => `<div class="mb-3"><p class="flex justify-between gap-3 text-sm mb-1"><span>${esc(n)}</span><b>${p} %</b></p><div class="ea-barra"><i style="width:${p}%;background:var(--ea-accent)"></i></div></div>`).join('')}</div>` : ''}
      <ul class="space-y-2">${lista.slice(0, 30).map((i) => {
        const uni = EA.universidad(i.u);
        return `<li class="ea-card p-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="ea-chip">${esc(uni ? uni.sigla : i.u)}</span>
          <span class="text-sm">${new Date(i.ts).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })} · ${i.modo === 'practica' ? 'práctica' : 'simulacro'}</span>
          <span class="text-xs ea-muted">versión ${esc(i.code)}</span>
          <b class="ml-auto">${i.correctas}/${i.total}</b>
        </li>`;
      }).join('')}</ul>`;
  }

  function dibujar(u) {
    const id = u ? u.id : null;
    if (id === dibujado) return;
    dibujado = id;
    logros = null;
    vista = 'avance';
    if (u) panel(u); else formularios();
  }

  app.addEventListener('click', async (e) => {
    const p = e.target.closest('[data-pestana]');
    if (p) {
      pestana = p.dataset.pestana;
      formularios();
      app.querySelector('[data-pestana="' + pestana + '"]').focus();
      return;
    }
    const t = e.target.closest('[data-vista]');
    if (t) {
      vista = t.dataset.vista;
      pintaVista();
      return;
    }
    const o = e.target.closest('[data-poner]');
    if (o) {
      const tipo = o.dataset.tipo;
      o.disabled = true;
      try {
        await db.actualizarPerfil({ [tipo]: db.usuario()[tipo] === o.dataset.poner ? '' : o.dataset.poner });
        repintaTarjeta();
        pintaVista();
      } catch (err) {
        o.disabled = false;
        o.insertAdjacentHTML('afterend', `<p class="text-xs" role="alert" style="color:var(--ea-bad)">${esc(err.message)}</p>`);
      }
      return;
    }
    const a = e.target.closest('[data-accion]')?.dataset.accion;
    if (a === 'salir') {
      await db.salir();
    } else if (a === 'exportar') {
      const datos = { perfil: db.usuario(), intentos: await db.intentos(), logros: await db.progreso() };
      const enlace = document.createElement('a');
      enlace.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' }));
      enlace.download = 'mis-datos-estudiandoando.json';
      enlace.click();
      setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
    } else if (a === 'eliminar') {
      const aviso = document.getElementById('mensaje-eliminar');
      if (document.getElementById('confirmar').value.trim().toUpperCase() !== 'ELIMINAR') { aviso.textContent = 'Escribe ELIMINAR para confirmar.'; return; }
      try { await db.eliminarCuenta(); } catch (err) { aviso.textContent = err.message; }
    }
  });

  app.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const form = new FormData(f);
    const d = Object.fromEntries(form);
    const boton = f.querySelector('[type=submit]');
    const aviso = f.querySelector('#mensaje');
    const di = (texto, mal) => { aviso.textContent = texto; aviso.style.color = mal ? 'var(--ea-bad)' : 'var(--ea-ok)'; };
    boton.disabled = true;
    try {
      if (f.id === 'perfil') {
        if (String(d.nombre).trim().length < 2) throw new Error('Escribe tu nombre o un apodo (mínimo 2 letras).');
        d.mostrar_universidad = form.has('mostrar_universidad');
        if (f.querySelector('[name=pose]')) d.destacadas = form.getAll('destacadas');
        if (d.destacadas && d.destacadas.length > 3) throw new Error('Elige como máximo 3 insignias destacadas.');
        await db.actualizarPerfil(d);
        repintaTarjeta();
        // La insignia «Con estilo» se gana al personalizar.
        cargarLogros(db.usuario());
        di('Cambios guardados.');
      } else if (pestana === 'registro') {
        if (!d.edad || !d.privacidad) throw new Error('Marca las dos casillas para crear tu cuenta.');
        const r = await db.registrar(d);
        if (r.confirmarCorreo) di('Te enviamos un correo. Ábrelo para confirmar tu cuenta y luego inicia sesión.');
        else if (d.universidad) EA.store.set('ea_noticias_u', [d.universidad]);
      } else {
        await db.entrar(d.email, d.password);
      }
      // Al entrar se muestra el perfil desde arriba, no a media página.
      if (f.id !== 'perfil' && db.usuario()) window.scrollTo(0, 0);
    } catch (err) {
      di(err.message, true);
    }
    boton.disabled = false;
  });

  app.addEventListener('change', (e) => {
    const f = e.target.closest('#perfil');
    if (!f || !['pose', 'color', 'fondo', 'accesorio', 'marco'].includes(e.target.name)) return;
    const previo = Object.assign({}, db.usuario());
    ['pose', 'color', 'fondo', 'accesorio', 'marco'].forEach((k) => {
      const c = f.querySelector('[name=' + k + ']:checked');
      if (c) previo[k] = c.value;
    });
    document.querySelector('#tarjeta .ea-avatar').outerHTML = EA.perfil.avatar(previo, { tam: '8rem', quieto: false });
  });

  window.addEventListener('hashchange', () => {
    if (!db.usuario() && (location.hash === '#registro' || location.hash === '')) {
      pestana = location.hash === '#registro' ? 'registro' : 'entrar';
      formularios();
    }
  });

  db.onCambio(dibujar);
  db.listo().then(() => dibujar(db.usuario()));
})();
