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

  function panel(u) {
    app.innerHTML = `
      ${avisoModo()}
      <div class="grid gap-5 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div class="space-y-4">
          <form id="perfil" class="ea-card ea-cinta p-5 space-y-3">
            <h2 class="font-bold">Mi perfil</h2>
            <p class="text-sm ea-muted break-all">${esc(u.email)}${u.rol !== 'alumno' ? ' · <span class="ea-chip">' + esc(u.rol) + '</span>' : ''}</p>
            ${campo('nombre', 'Nombre o apodo', `value="${esc(u.nombre)}" maxlength="40" required`)}
            <label class="block text-sm font-bold" for="universidad">Universidad meta<select id="universidad" name="universidad" class="ea-input mt-1 font-normal">${opciones(u.universidad)}</select></label>
            ${campo('carrera', 'Carrera', `value="${esc(u.carrera)}" maxlength="80"`)}
            <p id="mensaje" class="text-sm" role="status"></p>
            <button class="ea-btn w-full" type="submit">Guardar cambios</button>
          </form>
          <div class="ea-card p-5 space-y-2">
            <button type="button" class="ea-btn ea-btn-ghost w-full" data-accion="salir">Cerrar sesión</button>
            <button type="button" class="ea-btn ea-btn-ghost w-full" data-accion="exportar">Descargar mis datos</button>
            <details class="text-sm"><summary class="cursor-pointer font-bold py-1" style="color:var(--ea-bad)">Eliminar mi cuenta</summary>
              <p class="ea-muted my-2">Se borran tu perfil, historial y mensajes. No se puede deshacer. Escribe ELIMINAR para confirmar.</p>
              <input id="confirmar" class="ea-input" autocomplete="off" aria-label="Escribe ELIMINAR">
              <button type="button" class="ea-btn ea-btn-sm mt-2" data-accion="eliminar">Eliminar definitivamente</button>
              <p id="mensaje-eliminar" class="mt-1" role="alert"></p>
            </details>
          </div>
        </div>
        <section class="min-w-0">
          <h2 class="ea-serif text-3xl font-semibold mb-3">Mi avance</h2>
          <div id="historial"><p class="ea-muted">Cargando historial…</p></div>
        </section>
      </div>`;
    historial(u);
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
    const a = e.target.closest('[data-accion]')?.dataset.accion;
    if (a === 'salir') {
      await db.salir();
    } else if (a === 'exportar') {
      const datos = { perfil: db.usuario(), intentos: await db.intentos() };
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
    const d = Object.fromEntries(new FormData(f));
    const boton = f.querySelector('[type=submit]');
    const aviso = f.querySelector('#mensaje');
    const di = (texto, mal) => { aviso.textContent = texto; aviso.style.color = mal ? 'var(--ea-bad)' : 'var(--ea-ok)'; };
    boton.disabled = true;
    try {
      if (f.id === 'perfil') {
        if (String(d.nombre).trim().length < 2) throw new Error('Escribe tu nombre o un apodo (mínimo 2 letras).');
        await db.actualizarPerfil(d);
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

  window.addEventListener('hashchange', () => {
    if (!db.usuario() && (location.hash === '#registro' || location.hash === '')) {
      pestana = location.hash === '#registro' ? 'registro' : 'entrar';
      formularios();
    }
  });

  db.onCambio(dibujar);
  db.listo().then(() => dibujar(db.usuario()));
})();
