/* Comunidad: canales por categoría, respuestas, reacciones, presencia y moderación. */
(function () {
  'use strict';
  const EA = window.EA;
  const esc = EA.esc;
  const db = EA.db;
  const app = document.getElementById('chat');
  const LEIDOS = 'ea_chat_leidos';

  const REGLAS = [
    'Trata a los demás con respeto. No hay insultos, burlas ni acoso.',
    'Cuida tus datos: no publiques teléfono, domicilio, escuela, fichas ni contraseñas, y no quedes de verte con desconocidos.',
    'Si alguien te incomoda, bloquéalo, repórtalo y cuéntaselo a un adulto de confianza.',
    'No compartas exámenes reales ni material filtrado o con derechos de autor.',
    'Sin publicidad ni ventas.'
  ];

  let datos = null;
  let canales = [];
  let actual = null;
  let mensajes = [];
  let hayMas = false;
  let bloqueados = new Set();
  let conectados = [];
  let ultimos = {};
  let respondiendo = null;
  let editando = null;
  let cargaNum = 0;
  let usuarioId;
  const escribiendo = new Map();
  const tarjetas = new Map(); // id → lo que cada quien muestra de su perfil

  const esMod = () => ['moderador', 'admin'].includes(db.usuario()?.rol);
  const esAdmin = () => db.usuario()?.rol === 'admin';
  const puedePublicar = (c) => (c.tipo === 'eventos' ? esAdmin() : c.tipo !== 'anuncios' || esMod());
  const leidos = () => EA.store.get(LEIDOS, {});
  const canal = () => canales.find((c) => c.id === actual);
  const $ = (sel) => app.querySelector(sel);

  const color = (id) => 'hsl(' + (EA.hash(String(id)) % 360) + ' 55% 42%)';
  const inicial = (id, nombre) => `<span class="avatar" style="background:${color(id)}" aria-hidden="true">${esc(Array.from(nombre || '?')[0].toUpperCase())}</span>`;
  const tarjetaDe = (id) => (id === db.usuario()?.id ? db.usuario() : tarjetas.get(id));
  const avatar = (id, nombre, tam) => (tarjetaDe(id) ? EA.perfil.avatar(tarjetaDe(id), { tam: tam || '2.2rem' }) : inicial(id, nombre));
  const icono = (c) => (c.tipo === 'eventos' ? '<svg class="ico-evento" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5 1-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-1z"/></svg>' : `<span class="material-symbols-outlined">${c.tipo === 'anuncios' ? 'campaign' : 'tag'}</span>`);

  /* Trae las tarjetas que falten; devuelve true si llegó alguna. */
  async function pedirTarjetas(ids) {
    const faltan = Array.from(new Set(ids)).filter((id) => id && id !== db.usuario()?.id && !tarjetas.has(id)).slice(0, 100);
    if (!faltan.length) return false;
    try {
      const lista = await datos.tarjetas(faltan);
      lista.forEach((t) => tarjetas.set(t.id, t));
      return lista.length > 0;
    } catch (e) {
      console.warn(e);
      return false;
    }
  }
  const rolChip = (rol) => (rol && rol !== 'alumno' ? `<span class="ea-chip rol">${rol === 'admin' ? 'Admin' : 'Mod'}</span>` : '');

  // Formato ligero sobre texto ya escapado: `código`, **negritas**, *cursivas*, enlaces y menciones.
  function formato(texto) {
    const yo = db.usuario()?.nombre.split(' ')[0].toLowerCase();
    return String(texto).split(/(`[^`\n]+`|https?:\/\/[^\s<>"']+)/).map((parte, i) => {
      if (i % 2) {
        if (parte[0] === '`') return '<code>' + esc(parte.slice(1, -1)) + '</code>';
        const limpio = parte.replace(/[.,;:!?)\]]+$/, '');
        return `<a href="${esc(limpio)}" target="_blank" rel="noopener noreferrer nofollow ugc">${esc(limpio)}</a>` + esc(parte.slice(limpio.length));
      }
      return esc(parte)
        .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
        .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<i>$2</i>')
        .replace(/(^|\s)@([\p{L}\p{N}_]+)/gu, (m, a, n) => `${a}<span class="mencion${n.toLowerCase() === yo ? ' mia' : ''}">@${n}</span>`);
    }).join('');
  }

  const hora = (iso) => new Date(iso).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  const dia = (iso) => new Date(iso).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });

  // ---------- Estructura ----------
  function esqueleto() {
    app.innerHTML = `
      <div class="chat">
        <aside class="lado" id="lado" aria-label="Canales">
          <p class="titulo">Comunidad EA</p>
          <nav id="canales"></nav>
          <div id="yo"></div>
        </aside>
        <section class="centro" aria-label="Conversación">
          <header class="cabeza">
            <button type="button" class="icono solo-movil" data-accion="menu" aria-label="Ver canales"><span class="material-symbols-outlined">menu</span></button>
            <div class="min-w-0"><h1 id="nombre-canal"></h1><p id="tema" class="ea-muted"></p></div>
            <span class="grow"></span>
            <button type="button" class="icono" data-accion="reportes" id="btn-reportes" aria-label="Ver reportes" hidden><span class="material-symbols-outlined">flag</span></button>
            <button type="button" class="icono" data-accion="miembros" aria-label="Ver quién está conectado"><span class="material-symbols-outlined">group</span></button>
          </header>
          <p id="modo" class="modo" hidden></p>
          <section id="eventos" class="eventos" aria-label="Eventos" hidden></section>
          <div id="hilo" class="hilo" tabindex="0" aria-live="polite"></div>
          <div class="pie">
            <p id="tecleando" class="tecleando ea-muted"></p>
            <p id="error" class="error" role="alert"></p>
            <div id="contexto" class="contexto" hidden></div>
            <form id="redactar">
              <textarea id="texto" rows="1" maxlength="2000" aria-label="Escribe un mensaje"></textarea>
              <button type="submit" class="icono enviar" aria-label="Enviar"><span class="material-symbols-outlined">send</span></button>
            </form>
          </div>
        </section>
        <aside class="miembros" id="miembros" aria-label="Conectados"></aside>
        <button type="button" class="velo" data-accion="cerrar" aria-label="Cerrar panel" hidden></button>
      </div>
      <dialog id="dialogo"></dialog>`;
    if (datos.prueba) {
      $('#modo').hidden = false;
      $('#modo').textContent = 'Modo de prueba: la base de datos no está conectada, así que los mensajes solo se ven en este dispositivo.';
    }
    $('#btn-reportes').hidden = !esMod();
  }

  function pintaCanales() {
    const leido = leidos();
    const grupos = [];
    canales.forEach((c) => {
      let g = grupos.find((x) => x[0] === c.categoria);
      if (!g) grupos.push((g = [c.categoria, []]));
      g[1].push(c);
    });
    $('#canales').innerHTML = grupos.map(([nombre, lista]) => `<details open><summary>${esc(nombre)}</summary>${lista.map((c) => {
      const nuevo = c.id !== actual && ultimos[c.id] > (leido[c.id] || 0);
      return `<button type="button" class="canal ${c.id === actual ? 'activo' : ''} ${nuevo ? 'nuevo' : ''}" data-canal="${esc(c.id)}"${c.id === actual ? ' aria-current="true"' : ''}>${icono(c)}<span class="truncate">${esc(c.nombre)}</span>${nuevo ? '<span class="punto" aria-label="mensajes nuevos"></span>' : ''}</button>`;
    }).join('')}</details>`).join('');
    const u = db.usuario();
    $('#yo').innerHTML = `<a href="cuenta.html" class="yo">${avatar(u.id, u.nombre)}<span class="truncate"><b>${esc(u.nombre)}</b><small class="ea-muted">${esc(u.rol)}</small></span></a>`;
  }

  function pintaMiembros() {
    const orden = { admin: 0, moderador: 1, alumno: 2 };
    const lista = conectados.slice().sort((a, b) => (orden[a.rol] - orden[b.rol]) || a.nombre.localeCompare(b.nombre));
    $('#miembros').innerHTML = `<p class="titulo">Conectados · ${lista.length}</p><ul>${lista.map((m) => `<li><button type="button" data-persona="${esc(m.id)}" data-nombre="${esc(m.nombre)}">${avatar(m.id, m.nombre, '1.75rem')}<span class="truncate">${esc(m.nombre)}</span>${rolChip(m.rol)}</button></li>`).join('')}</ul>`;
  }

  // ---------- Mensajes ----------
  function mensajeHtml(m, anterior) {
    const u = db.usuario();
    const separador = !anterior || new Date(anterior.creado).toDateString() !== new Date(m.creado).toDateString()
      ? `<p class="dia"><span>${esc(dia(m.creado))}</span></p>` : '';
    // Mensajes seguidos de la misma persona (menos de 5 minutos) se agrupan.
    const seguido = !separador && anterior.user_id === m.user_id && !m.respuesta_a && new Date(m.creado) - new Date(anterior.creado) < 3e5 && !bloqueados.has(anterior.user_id);
    if (bloqueados.has(m.user_id)) return separador + `<p class="oculto ea-muted">Mensaje de una persona bloqueada. <button type="button" data-accion="desbloquear" data-quien="${esc(m.user_id)}">Desbloquear</button></p>`;

    const cuenta = {};
    (m.reacciones || []).forEach((r) => {
      const c = (cuenta[r.emoji] = cuenta[r.emoji] || { n: 0, mia: false });
      c.n++;
      if (r.user_id === u.id) c.mia = true;
    });
    const reacciones = Object.entries(cuenta).map(([e, c]) => `<button type="button" class="reaccion ${c.mia ? 'mia' : ''}" data-accion="reaccionar" data-emoji="${esc(e)}" aria-pressed="${c.mia}" aria-label="${esc(e)} ${c.n}">${esc(e)} ${c.n}</button>`).join('');
    const cita = m.respuesta_a ? `<p class="cita ea-muted"><span class="material-symbols-outlined">reply</span>${m.cita ? '<b>' + esc(m.cita.autor) + '</b> ' + (m.cita.borrado ? '<i>mensaje eliminado</i>' : esc(m.cita.contenido.replace(/\*\*|`/g, '').slice(0, 90))) : '<i>mensaje no disponible</i>'}</p>` : '';
    const cuerpo = m.borrado ? '<i class="ea-muted">Mensaje eliminado</i>' : m.oculto ? '<i class="ea-muted">Mensaje oculto por varios reportes, en revisión.</i>' : formato(m.contenido) + (m.editado ? ' <small class="ea-muted">(editado)</small>' : '');

    return separador + `
      <article class="msg ${seguido ? 'seguido' : ''}" data-id="${m.id}" tabindex="0">
        <div class="margen">${seguido ? `<small class="ea-muted">${hora(m.creado)}</small>` : `<button type="button" data-persona="${esc(m.user_id)}" data-nombre="${esc(m.autor)}" aria-label="Opciones de ${esc(m.autor)}">${avatar(m.user_id, m.autor)}</button>`}</div>
        <div class="cuerpo">
          ${cita}
          ${seguido ? '' : `<p class="autor"><b style="color:${color(m.user_id)}">${esc(m.autor)}</b>${rolChip(m.autor_rol)}<small class="ea-muted">${hora(m.creado)}</small></p>`}
          <p class="texto">${cuerpo}</p>
          ${reacciones ? `<div class="reacciones">${reacciones}</div>` : ''}
        </div>
        ${m.borrado ? '' : `<div class="acciones">
          <button type="button" class="icono" data-accion="elegir" aria-label="Reaccionar"><span class="material-symbols-outlined">add_reaction</span></button>
          <button type="button" class="icono" data-accion="responder" aria-label="Responder"><span class="material-symbols-outlined">reply</span></button>
          ${m.user_id === u.id ? '<button type="button" class="icono" data-accion="editar" aria-label="Editar"><span class="material-symbols-outlined">edit</span></button>' : '<button type="button" class="icono" data-accion="reportar" aria-label="Reportar"><span class="material-symbols-outlined">flag</span></button>'}
          ${m.user_id === u.id || esMod() ? '<button type="button" class="icono" data-accion="borrar" aria-label="Eliminar"><span class="material-symbols-outlined">delete</span></button>' : ''}
        </div>`}
      </article>`;
  }

  function pintaHilo(alFinal) {
    const hilo = $('#hilo');
    const c = canal();
    const abajo = hilo.scrollHeight - hilo.scrollTop - hilo.clientHeight < 80;
    const previo = hilo.scrollTop;
    const bienvenida = c.id === 'reglas'
      ? `<div class="bienvenida"><h2>Reglas de la comunidad</h2><ol>${REGLAS.map((r) => '<li>' + esc(r) + '</li>').join('')}</ol></div>`
      : `<div class="bienvenida">${window.EA.mascota ? '<span class="ea-suelto" style="margin-left:0">' + window.EA.mascota('saluda') + '</span>' : ''}<h2>Te damos la bienvenida a #${esc(c.nombre)}</h2><p class="ea-muted">${esc(c.tema)}</p></div>`;
    hilo.innerHTML = (hayMas ? '<p class="mas"><button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-accion="anteriores">Cargar mensajes anteriores</button></p>' : bienvenida) +
      mensajes.map((m, i) => mensajeHtml(m, mensajes[i - 1])).join('');
    hilo.scrollTop = alFinal || abajo ? hilo.scrollHeight : previo;
  }

  function marcarLeido() {
    const ultimo = mensajes.length ? mensajes[mensajes.length - 1].id : 0;
    if (!ultimo) return;
    const l = leidos();
    l[actual] = Math.max(l[actual] || 0, ultimo);
    ultimos[actual] = Math.max(ultimos[actual] || 0, ultimo);
    EA.store.set(LEIDOS, l);
  }

  const error = (e) => {
    const el = $('#error');
    if (!el) return;
    el.textContent = e ? e.message || String(e) : '';
    clearTimeout(error.t);
    if (e) error.t = setTimeout(() => { el.textContent = ''; }, 6000);
  };
  const intentar = async (fn) => { try { await fn(); error(null); return true; } catch (e) { error(e); return false; } };

  async function recargar(alFinal) {
    const num = ++cargaNum;
    const id = actual;
    try {
      const r = await datos.mensajes(id);
      if (num !== cargaNum || id !== actual) return;
      // Conserva las páginas antiguas que ya se habían cargado.
      const primero = r.lista.length ? r.lista[0].id : Infinity;
      const antiguos = alFinal ? [] : mensajes.filter((m) => m.id < primero);
      mensajes = antiguos.concat(r.lista);
      if (!antiguos.length) hayMas = r.hayMas;
      pintaHilo(alFinal);
      marcarLeido();
      pintaCanales();
      if (await pedirTarjetas(mensajes.map((m) => m.user_id))) {
        if (num !== cargaNum || id !== actual) return;
        pintaHilo();
      }
      if (canal().tipo === 'eventos') await pintaEventos();
    } catch (e) {
      error(e);
    }
  }

  function contexto() {
    const el = $('#contexto');
    const activo = editando || respondiendo;
    el.hidden = !activo;
    el.innerHTML = activo ? `<span class="truncate">${editando ? 'Editando tu mensaje' : 'Respondiendo a <b>' + esc(respondiendo.autor) + '</b>'}</span><button type="button" class="icono" data-accion="cancelar" aria-label="Cancelar"><span class="material-symbols-outlined">close</span></button>` : '';
  }

  async function abrir(id) {
    actual = canales.some((c) => c.id === id) ? id : 'general';
    mensajes = [];
    hayMas = false;
    respondiendo = editando = null;
    escribiendo.clear();
    const c = canal();
    const puede = puedePublicar(c);
    // Las tarjetas se vuelven a pedir al cambiar de canal, por si alguien cambió su perfil.
    tarjetas.clear();
    $('#eventos').hidden = c.tipo !== 'eventos';
    $('#eventos').innerHTML = '';
    pintaMiembros();
    pedirTarjetas(conectados.map((x) => x.id)).then((hay) => { if (hay) pintaMiembros(); });
    $('#nombre-canal').textContent = '# ' + c.nombre;
    $('#tema').textContent = c.tema;
    const t = $('#texto');
    t.value = '';
    t.disabled = !puede;
    t.placeholder = puede ? 'Enviar mensaje a #' + c.nombre : c.tipo === 'eventos' ? 'Solo administradores publican aquí' : 'Solo moderación publica en este canal';
    $('.enviar').disabled = !puede;
    $('#tecleando').textContent = '';
    contexto();
    error(null);
    cerrarPaneles();
    history.replaceState(null, '', '#' + actual);
    pintaCanales();
    pintaHilo(true);
    await recargar(true);
  }

  // ---------- Diálogos ----------
  function dialogo(html, alEnviar) {
    const d = $('#dialogo');
    d.innerHTML = `<form method="dialog">${html}<p class="d-error" role="alert"></p></form>`;
    d.querySelector('form').addEventListener('submit', async (e) => {
      const valor = e.submitter?.value;
      if (!valor || valor === 'cerrar' || !alEnviar) return;
      e.preventDefault();
      const boton = e.submitter;
      boton.disabled = true;
      try {
        await alEnviar(valor, new FormData(e.target), boton);
        d.close();
      } catch (err) {
        d.querySelector('.d-error').textContent = err.message;
        boton.disabled = false;
      }
    });
    d.showModal();
  }
  const cerrarBtn = '<button class="ea-btn ea-btn-ghost ea-btn-sm" value="cerrar" formnovalidate>Cancelar</button>';

  // ---------- Eventos ----------
  const CONDICIONES = { libre: 'Solo pide tu premio.', simulacro: 'Completa un simulacro de al menos 20 reactivos durante el evento.', mensaje: 'Escribe un mensaje en la comunidad durante el evento.' };

  function restante(fin) {
    const horas = Math.ceil((Date.parse(fin) - Date.now()) / 36e5);
    return horas > 48 ? `Quedan ${Math.floor(horas / 24)} días` : horas > 1 ? `Quedan ${horas} horas` : 'Termina en menos de una hora';
  }

  function eventoHtml(e, mios) {
    const o = EA.perfil.OBJETOS[e.objeto_id];
    if (!o) return '';
    const abierto = Date.parse(e.termina) > Date.now();
    const mio = mios.includes(e.objeto_id);
    const muestra = Object.assign({}, db.usuario(), o.tipo === 'marco' ? { marco: e.objeto_id } : { accesorio: e.objeto_id });
    return `<article class="evento ${abierto ? '' : 'pasado'}">
      ${EA.perfil.avatar(muestra, { tam: '4rem' })}
      <div class="min-w-0 grow">
        <h2>${esc(e.titulo)}</h2>
        ${e.descripcion ? `<p>${esc(e.descripcion)}</p>` : ''}
        <p class="ea-muted">Premio: <b>${esc(o.nombre)}</b>. ${CONDICIONES[e.condicion] || ''}</p>
        <p class="ea-muted">${abierto ? restante(e.termina) : 'Terminó el ' + esc(dia(e.termina))}</p>
        <div class="botones">
          ${mio ? '<span class="ea-chip">Ya lo tienes</span> <a class="ea-btn ea-btn-ghost ea-btn-sm" href="cuenta.html">Usarlo en mi perfil</a>' : abierto ? `<button type="button" class="ea-btn ea-btn-sm" data-accion="reclamar" data-evento="${e.id}">Conseguir</button>` : ''}
          ${abierto && esAdmin() ? `<button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-accion="cerrar-evento" data-evento="${e.id}">Cerrar evento</button>` : ''}
        </div>
      </div>
    </article>`;
  }

  async function pintaEventos() {
    const id = actual;
    const panel = $('#eventos');
    try {
      const r = await datos.eventos();
      if (id !== actual) return;
      const abiertos = r.lista.filter((e) => Date.parse(e.termina) > Date.now());
      const pasados = r.lista.filter((e) => !abiertos.includes(e));
      // El panel le quita alto a la conversación: si estaba al final, ahí debe seguir.
      const hilo = $('#hilo');
      const abajo = hilo.scrollHeight - hilo.scrollTop - hilo.clientHeight < 80;
      panel.innerHTML = `
        ${esAdmin() ? '<p><button type="button" class="ea-btn ea-btn-sm" data-accion="nuevo-evento">Crear evento</button></p>' : ''}
        ${abiertos.length ? abiertos.map((e) => eventoHtml(e, r.mios)).join('') : `<p class="ea-muted">${datos.prueba ? 'Los eventos funcionan con la base de datos en la nube.' : 'No hay eventos abiertos por ahora. Aquí aparecerán.'}</p>`}
        ${pasados.length ? `<details><summary>Eventos anteriores (${pasados.length})</summary>${pasados.map((e) => eventoHtml(e, r.mios)).join('')}</details>` : ''}`;
      if (abajo) hilo.scrollTop = hilo.scrollHeight;
    } catch (e) {
      error(e);
    }
  }

  function nuevoEvento() {
    const premios = Object.entries(EA.perfil.OBJETOS).map(([id, o]) => `<option value="${id}">${esc(o.nombre)}</option>`).join('');
    dialogo(`<h2>Crear evento</h2>
      <label>Título<input name="titulo" class="ea-input" minlength="3" maxlength="60" required></label>
      <label>Descripción<textarea name="descripcion" class="ea-input" maxlength="300" rows="2"></textarea></label>
      <label>Premio<select name="objeto" class="ea-input">${premios}</select></label>
      <label>Cómo se consigue<select name="condicion" class="ea-input"><option value="libre">Libre: basta con pedirlo</option><option value="simulacro">Completando un simulacro</option><option value="mensaje">Escribiendo en la comunidad</option></select></label>
      <label>Duración en días<input name="dias" type="number" class="ea-input" min="1" max="60" value="7" required></label>
      <div class="botones"><button class="ea-btn ea-btn-sm" value="si">Publicar evento</button>${cerrarBtn}</div>`, async (v, form) => {
      const e = Object.fromEntries(form);
      await datos.crearEvento(Object.assign(e, { dias: Number(e.dias) }));
      await recargar(true);
    });
  }

  function premioConseguido(id) {
    const o = EA.perfil.OBJETOS[id];
    const muestra = Object.assign({}, db.usuario(), o.tipo === 'marco' ? { marco: id } : { accesorio: id });
    dialogo(`<div class="premio">${EA.perfil.avatar(muestra, { tam: '8rem', quieto: false })}<h2>¡Conseguiste: ${esc(o.nombre)}!</h2></div>
      <div class="botones"><button class="ea-btn ea-btn-sm" value="usar">Ponérmelo</button><button class="ea-btn ea-btn-ghost ea-btn-sm" value="cerrar" formnovalidate>Después</button></div>`, async () => {
      await db.actualizarPerfil({ [o.tipo]: id });
      pintaCanales();
      pintaHilo();
    });
  }

  function persona(id, nombre) {
    const yo = id === db.usuario().id;
    const bloqueado = bloqueados.has(id);
    const t = tarjetaDe(id);
    const uni = t && t.universidad;
    const ficha = t ? `<div class="ficha">
        ${avatar(id, nombre, '6rem')}
        ${t.titulo ? `<p><span class="ea-chip">${esc(EA.perfil.titulo(t.titulo))}</span></p>` : ''}
        ${t.frase ? `<p class="ea-frase">“${esc(t.frase)}”</p>` : ''}
        ${t.destacadas && t.destacadas.length ? `<p class="medallas">${t.destacadas.map((d) => EA.perfil.medalla(d, true, '2.6rem')).join('')}</p>` : ''}
        ${uni ? `<p class="ea-muted">Meta: ${esc(uni.toUpperCase())}</p>` : ''}
      </div>` : '';
    if (yo) {
      dialogo(`<h2>${esc(nombre)}</h2>${ficha}<div class="botones"><a class="ea-btn ea-btn-sm" href="cuenta.html">Personalizar mi perfil</a>${cerrarBtn}</div>`);
      return;
    }
    dialogo(`<h2>${esc(nombre)}</h2>${ficha}
      <div class="botones">
        <button class="ea-btn ea-btn-sm" value="mencionar">Mencionar</button>
        ${esMod() && t && t.frase ? '<button class="ea-btn ea-btn-ghost ea-btn-sm" value="quitar-frase">Quitar frase</button>' : ''}
        <button class="ea-btn ea-btn-ghost ea-btn-sm" value="bloquear">${bloqueado ? 'Desbloquear' : 'Bloquear'}</button>
        ${esMod() ? '<button class="ea-btn ea-btn-ghost ea-btn-sm" value="10">Silenciar 10 min</button><button class="ea-btn ea-btn-ghost ea-btn-sm" value="1440">Silenciar 24 h</button><button class="ea-btn ea-btn-ghost ea-btn-sm" value="expulsar">Expulsar</button>' : ''}
        ${cerrarBtn}
      </div>`, async (v) => {
      if (v === 'mencionar') {
        const t = $('#texto');
        if (!t.disabled) { t.value += (t.value && !/\s$/.test(t.value) ? ' ' : '') + '@' + nombre.split(' ')[0] + ' '; setTimeout(() => t.focus(), 0); }
      } else if (v === 'bloquear') {
        await datos.bloquear(id, bloqueado);
        bloqueado ? bloqueados.delete(id) : bloqueados.add(id);
        pintaHilo();
      } else if (v === 'expulsar') {
        setTimeout(() => confirmarExpulsion(id, nombre), 0);
      } else if (v === 'quitar-frase') {
        await datos.quitarFrase(id);
        tarjetas.delete(id);
        await pedirTarjetas([id]);
      } else {
        await datos.silenciar(id, Number(v));
      }
    });
  }

  function confirmarExpulsion(id, nombre) {
    dialogo(`<h2>¿Expulsar a ${esc(nombre)}?</h2><p class="ea-muted">Dejará de ver y escribir en la comunidad y se borrarán todos sus mensajes. Puedes readmitirle desde los reportes, pero los mensajes no vuelven.</p><div class="botones"><button class="ea-btn ea-btn-sm" value="si">Expulsar y borrar</button>${cerrarBtn}</div>`, async () => {
      await datos.expulsar(id);
      await recargar();
    });
  }

  async function verReportes() {
    let lista = [];
    let fuera = [];
    if (!(await intentar(async () => { [lista, fuera] = await Promise.all([datos.reportes(), datos.expulsados()]); }))) return;
    dialogo(`<h2>Reportes pendientes</h2>${lista.length ? lista.map((r) => `
      <div class="reporte"><p><b>${esc(r.autor)}</b> en #${esc(r.canal_id)}${r.oculto ? ' <span class="ea-chip">oculto</span>' : ''}</p><p>${r.borrado ? '<i>eliminado</i>' : esc(r.contenido)}</p><p class="ea-muted">Motivo: ${esc(r.motivo || 'sin especificar')}</p>
      <div class="botones"><button class="ea-btn ea-btn-sm" value="borrar:${r.mensaje_id}">Eliminar mensaje</button><button class="ea-btn ea-btn-ghost ea-btn-sm" value="resolver:${r.mensaje_id}">Descartar</button><button class="ea-btn ea-btn-ghost ea-btn-sm" value="expulsar:${esc(r.user_id)}">Expulsar autor</button></div></div>`).join('') : '<p class="ea-muted">No hay reportes.</p>'}
      ${fuera.length ? `<h2>Expulsados</h2>${fuera.map((p) => `<div class="reporte"><p><b>${esc(p.nombre)}</b></p><div class="botones"><button class="ea-btn ea-btn-ghost ea-btn-sm" value="readmitir:${esc(p.id)}">Readmitir</button></div></div>`).join('')}` : ''}
      <div class="botones">${cerrarBtn}</div>`, async (v) => {
      const [accion, dato] = v.split(':');
      if (accion === 'expulsar') {
        const r = lista.find((x) => x.user_id === dato);
        setTimeout(() => confirmarExpulsion(dato, r.autor), 0);
        return;
      }
      if (accion === 'readmitir') await datos.readmitir(dato);
      else {
        if (accion === 'borrar') await datos.borrar(Number(dato));
        await datos.resolver(Number(dato));
      }
      await recargar();
      setTimeout(verReportes, 0);
    });
  }

  function cerrarPaneles() {
    $('#lado')?.classList.remove('abierto');
    $('#miembros')?.classList.remove('abierto');
    const v = $('.velo');
    if (v) v.hidden = true;
  }

  // ---------- Eventos ----------
  app.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-canal]');
    if (c) return abrir(c.dataset.canal);
    const p = e.target.closest('[data-persona]');
    if (p) return persona(p.dataset.persona, p.dataset.nombre);
    const b = e.target.closest('[data-accion]');
    if (!b) return;
    const a = b.dataset.accion;
    const art = b.closest('.msg');
    const m = art && mensajes.find((x) => String(x.id) === art.dataset.id);

    if (a === 'menu' || a === 'miembros') {
      $(a === 'menu' ? '#lado' : '#miembros').classList.toggle('abierto');
      $('.velo').hidden = !app.querySelector('.abierto');
    } else if (a === 'cerrar') {
      cerrarPaneles();
    } else if (a === 'reportes') {
      verReportes();
    } else if (a === 'nuevo-evento') {
      nuevoEvento();
    } else if (a === 'reclamar') {
      b.disabled = true;
      const ok = await intentar(async () => {
        const objeto = await datos.reclamar(Number(b.dataset.evento));
        await pintaEventos();
        premioConseguido(objeto);
      });
      if (!ok) b.disabled = false;
    } else if (a === 'cerrar-evento') {
      dialogo(`<h2>¿Cerrar este evento?</h2><p class="ea-muted">Nadie más podrá conseguir el premio. Quienes ya lo tienen lo conservan.</p><div class="botones"><button class="ea-btn ea-btn-sm" value="si">Cerrar evento</button>${cerrarBtn}</div>`, async () => {
        await datos.cerrarEvento(Number(b.dataset.evento));
        await pintaEventos();
      });
    } else if (a === 'anteriores') {
      await intentar(async () => {
        const hilo = $('#hilo');
        const alto = hilo.scrollHeight;
        const r = await datos.mensajes(actual, mensajes[0].id);
        mensajes = r.lista.concat(mensajes);
        hayMas = r.hayMas;
        pintaHilo();
        hilo.scrollTop = hilo.scrollHeight - alto;
      });
    } else if (a === 'desbloquear') {
      await intentar(async () => { await datos.bloquear(b.dataset.quien, true); bloqueados.delete(b.dataset.quien); pintaHilo(); });
    } else if (a === 'cancelar') {
      if (editando) $('#texto').value = '';
      editando = respondiendo = null;
      contexto();
    } else if (m && a === 'responder') {
      editando = null;
      respondiendo = m;
      contexto();
      $('#texto').focus();
    } else if (m && a === 'editar') {
      respondiendo = null;
      editando = m;
      $('#texto').disabled = false;
      $('#texto').value = m.contenido;
      contexto();
      $('#texto').focus();
    } else if (m && a === 'elegir') {
      dialogo(`<h2>Reaccionar</h2><div class="botones emojis">${EA.EMOJIS.map((x) => `<button class="reaccion" value="${x}" aria-label="Reaccionar con ${x}">${x}</button>`).join('')}</div><div class="botones">${cerrarBtn}</div>`, async (emoji) => {
        await datos.reaccionar(m.id, emoji, false);
        await recargar();
      });
    } else if (m && a === 'reaccionar') {
      await intentar(async () => { await datos.reaccionar(m.id, b.dataset.emoji, b.getAttribute('aria-pressed') === 'true'); await recargar(); });
    } else if (m && a === 'borrar') {
      dialogo(`<h2>¿Eliminar este mensaje?</h2><p class="ea-muted">No se puede deshacer.</p><div class="botones"><button class="ea-btn ea-btn-sm" value="si">Eliminar</button>${cerrarBtn}</div>`, async () => { await datos.borrar(m.id); await recargar(); });
    } else if (m && a === 'reportar') {
      dialogo(`<h2>Reportar mensaje de ${esc(m.autor)}</h2><label>¿Qué pasa?<select name="motivo" class="ea-input"><option>Insultos o acoso</option><option>Datos personales</option><option>Spam o ventas</option><option>Contenido sexual o peligroso</option><option>Material de examen filtrado</option><option>Otro</option></select></label><div class="botones"><button class="ea-btn ea-btn-sm" value="si">Enviar reporte</button>${cerrarBtn}</div>`, async (v, form) => {
        await datos.reportar(m.id, form.get('motivo'));
        error({ message: datos.prueba ? 'En modo de prueba no hay moderación: bloquea a la persona si lo necesitas.' : 'Reporte enviado a moderación. Gracias.' });
      });
    }
  });

  let avisoTecleo = 0;
  app.addEventListener('input', (e) => {
    if (e.target.id !== 'texto') return;
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 140) + 'px';
    if (e.target.value && Date.now() - avisoTecleo > 2500) {
      avisoTecleo = Date.now();
      datos.escribiendo(actual);
    }
  });

  app.addEventListener('keydown', (e) => {
    if (e.target.id !== 'texto') return;
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && window.matchMedia('(pointer: fine)').matches) {
      e.preventDefault();
      $('#redactar').requestSubmit();
    } else if (e.key === 'Escape') {
      if (editando) e.target.value = '';
      editando = respondiendo = null;
      contexto();
    }
  });

  let enviando = false;
  app.addEventListener('submit', async (e) => {
    if (e.target.id !== 'redactar') return;
    e.preventDefault();
    const t = $('#texto');
    const contenido = t.value.trim();
    if (!contenido || enviando) return;
    enviando = true;
    const ok = await intentar(() => (editando ? datos.editar(editando.id, contenido) : datos.enviar(actual, contenido, respondiendo?.id)));
    enviando = false;
    if (!ok) return;
    const nuevo = !editando;
    t.value = '';
    t.style.height = 'auto';
    editando = respondiendo = null;
    contexto();
    await recargar();
    if (nuevo) $('#hilo').scrollTop = $('#hilo').scrollHeight;
  });

  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (datos && id !== actual && canales.some((c) => c.id === id)) abrir(id);
  });

  let pendiente = null;
  const oyentes = {
    alCambiar(idCanal, nuevo) {
      if (idCanal === actual) {
        clearTimeout(pendiente);
        pendiente = setTimeout(() => recargar(), 120);
      } else if (idCanal) {
        ultimos[idCanal] = nuevo ? nuevo.id : Number.MAX_SAFE_INTEGER;
        pintaCanales();
      }
    },
    async alListo() {
      if (!datos) return;
      recargar();
      try { ultimos = await datos.ultimos(); pintaCanales(); } catch (e) { error(e); }
    },
    alReaccion(idMensaje) {
      if (!idMensaje || mensajes.some((m) => m.id === idMensaje)) oyentes.alCambiar(actual);
    },
    alPresencia(lista) {
      conectados = lista.filter((x) => x && x.id);
      pintaMiembros();
      pedirTarjetas(conectados.map((x) => x.id)).then((hay) => { if (hay && datos) pintaMiembros(); });
    },
    alEscribiendo(p) {
      if (p.canal !== actual || p.id === db.usuario()?.id || bloqueados.has(p.id)) return;
      clearTimeout(escribiendo.get(p.id)?.t);
      const fin = () => { escribiendo.delete(p.id); pintaTecleo(); };
      escribiendo.set(p.id, { nombre: p.nombre, t: setTimeout(fin, 3500) });
      pintaTecleo();
    },
    alEstado(estado) {
      if (estado === 'CHANNEL_ERROR' || estado === 'TIMED_OUT') error({ message: 'Sin conexión en tiempo real. Recarga la página si no ves mensajes nuevos.' });
    }
  };
  function pintaTecleo() {
    const n = Array.from(escribiendo.values(), (x) => x.nombre);
    const el = $('#tecleando');
    if (el) el.textContent = !n.length ? '' : n.length > 3 ? 'Varias personas están escribiendo…' : n.join(', ') + (n.length === 1 ? ' está' : ' están') + ' escribiendo…';
  }

  function puerta() {
    app.innerHTML = `
      <div class="puerta ea-card">
        <span class="ea-suelto">${window.EA.mascota ? window.EA.mascota('saluda') : ''}</span>
        <h1 class="ea-serif text-4xl font-semibold text-center mb-2"><span class="ea-marca">Comunidad</span></h1>
        <p class="ea-muted mb-4">Canales por materia y por universidad para resolver dudas y estudiar en compañía. Necesitas una cuenta para entrar.</p>
        <h2 class="font-bold mb-2">Reglas</h2>
        <ol class="list-decimal pl-5 text-sm space-y-1 mb-5">${REGLAS.map((r) => '<li>' + esc(r) + '</li>').join('')}</ol>
        <div class="flex flex-wrap gap-3"><a class="ea-btn" href="cuenta.html#registro">Crear cuenta</a><a class="ea-btn ea-btn-ghost" href="cuenta.html">Iniciar sesión</a></div>
      </div>`;
  }

  async function iniciar(u) {
    const id = u ? u.id : null;
    if (id === usuarioId) return;
    usuarioId = id;
    datos?.desconectar();
    datos = null;
    if (!u) { puerta(); return; }
    if (u.expulsado) {
      app.innerHTML = '<div class="puerta ea-card"><h1 class="ea-serif text-4xl font-semibold mb-2">Comunidad</h1><p>Tu acceso a la comunidad fue suspendido por moderación. Tus simuladores, guías e historial siguen disponibles.</p></div>';
      return;
    }
    try {
      datos = EA.chatDatos();
      esqueleto();
      if (!navigator.onLine) throw new Error('Failed to fetch');
      canales = await datos.canales();
      if (!canales.length) throw new Error('No hay canales. Ejecuta supabase/schema.sql.');
      bloqueados = new Set(await datos.bloqueos());
      ultimos = await datos.ultimos();
      datos.conectar(oyentes);
      pintaMiembros();
      await abrir(location.hash.slice(1) || 'general');
    } catch (e) {
      console.warn(e);
      // Si falló por la conexión, se puede reintentar.
      const sinRed = !navigator.onLine || /fetch|network|load failed/i.test(e.message);
      app.innerHTML = `<div class="puerta ea-card"><p>${sinRed ? 'La comunidad necesita internet. Revisa tu conexión e inténtalo de nuevo.' : 'No se pudo abrir la comunidad: ' + esc(e.message)}</p>${sinRed ? '<button type="button" class="ea-btn ea-btn-sm mt-4" data-reintentar>Reintentar</button>' : ''}</div>`;
      if (sinRed) {
        datos?.desconectar();
        datos = null;
        usuarioId = undefined;
        app.querySelector('[data-reintentar]').addEventListener('click', () => iniciar(db.usuario()));
      }
    }
  }

  db.onCambio(iniciar);
  // Si se abrió sin internet, se reintenta al volver la conexión.
  window.addEventListener('online', () => { if (!datos) iniciar(db.usuario()); });
  db.listo().then(() => iniciar(db.usuario()));
})();
