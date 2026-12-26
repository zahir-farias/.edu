/* Cuentas e historial. Usa Supabase si está configurado; si no, el almacenamiento del navegador. */
(function () {
  'use strict';
  const EA = (window.EA = window.EA || {});
  const cfg = window.EA_CONFIG || {};
  const nube = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const base = (document.currentScript && document.currentScript.src.replace(/assets\/js\/db\.js.*$/, '')) || '';

  const store = {
    get(k, f) { try { const v = localStorage.getItem(k); return v == null ? f : JSON.parse(v); } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    remove(k) { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } }
  };

  let usuario = null;
  let cliente = null;
  const oyentes = [];
  const avisar = () => oyentes.forEach((fn) => { try { fn(usuario); } catch (e) { console.error(e); } });

  const db = (EA.db = {
    modo: nube ? 'nube' : 'local',
    cliente: () => cliente,
    usuario: () => usuario,
    onCambio(fn) { oyentes.push(fn); }
  });

  const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  const limpiarCorreo = (c) => String(c || '').trim().toLowerCase();

  function validar({ email, password, nombre }) {
    if (nombre !== undefined && String(nombre).trim().length < 2) throw new Error('Escribe tu nombre o un apodo (mínimo 2 letras).');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpiarCorreo(email))) throw new Error('Escribe un correo válido.');
    if (String(password || '').length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
  }

  // ---------- Modo local ----------
  async function derivar(password, salt) {
    if (!(window.crypto && crypto.subtle)) throw new Error('Este navegador no permite cuentas locales. Abre el sitio con HTTPS.');
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 120000 }, material, 256);
    return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Lo que cada quien puede personalizar (con su valor inicial).
  const PERSONAL = { pose: 'saluda', color: 'marino', fondo: 'papel', accesorio: '', marco: '', titulo: '', frase: '', destacadas: [], mostrar_universidad: false, fecha_examen: null };
  const EDITABLES = ['nombre', 'universidad', 'carrera'].concat(Object.keys(PERSONAL));
  const CAMPOS_PERFIL = EDITABLES.concat(['rol', 'creado', 'expulsado']).join(',');
  const limpiar = (patch) => {
    const c = {};
    EDITABLES.forEach((k) => {
      const v = patch[k];
      if (v === undefined) return;
      c[k] = k === 'destacadas' ? v.slice(0, 3) : k === 'mostrar_universidad' ? !!v : k === 'fecha_examen' ? v || null : String(v).trim();
    });
    return c;
  };
  const publico = (u) => {
    if (!u) return null;
    const p = { id: u.id, email: u.email, nombre: u.nombre, universidad: u.universidad || '', carrera: u.carrera || '', rol: u.rol || 'alumno', expulsado: !!u.expulsado, creado: u.creado };
    Object.keys(PERSONAL).forEach((k) => { p[k] = u[k] == null ? PERSONAL[k] : u[k]; });
    return p;
  };
  const usuarios = () => store.get('ea_usuarios', []);

  const local = {
    async iniciar() {
      const id = store.get('ea_sesion', null);
      usuario = publico(usuarios().find((u) => u.id === id));
    },
    async registrar(datos) {
      validar(datos);
      const email = limpiarCorreo(datos.email);
      const lista = usuarios();
      if (lista.some((u) => u.email === email)) throw new Error('Ya hay una cuenta con ese correo en este dispositivo.');
      const salt = uid();
      const nuevo = { id: uid(), email, nombre: datos.nombre.trim(), universidad: datos.universidad || '', carrera: datos.carrera || '', rol: 'alumno', creado: new Date().toISOString(), salt, hash: await derivar(datos.password, salt) };
      lista.push(nuevo);
      if (!store.set('ea_usuarios', lista)) throw new Error('No se pudo guardar. Revisa que el navegador permita almacenamiento.');
      store.set('ea_sesion', nuevo.id);
      usuario = publico(nuevo);
      return { confirmarCorreo: false };
    },
    async entrar(email, password) {
      const u = usuarios().find((x) => x.email === limpiarCorreo(email));
      if (!u || (await derivar(password, u.salt)) !== u.hash) throw new Error('Correo o contraseña incorrectos.');
      store.set('ea_sesion', u.id);
      usuario = publico(u);
    },
    async salir() { store.remove('ea_sesion'); usuario = null; },
    async actualizar(patch) {
      const lista = usuarios();
      const u = lista.find((x) => x.id === usuario.id);
      Object.assign(u, limpiar(patch));
      store.set('ea_usuarios', lista);
      usuario = publico(u);
    },
    async eliminar() {
      store.set('ea_usuarios', usuarios().filter((x) => x.id !== usuario.id));
      store.set('ea_intentos', store.get('ea_intentos', []).filter((x) => x.user !== usuario.id));
      store.remove('ea_notas:' + usuario.id);
      await local.salir();
    },
    async guardar() {},
    async intentos() { return []; },
    async progreso() { return null; } // insignias y objetos solo con la base de datos
  };

  // Prueba de trabajo del registro: encontrar un número cuyo resumen empiece en cero.
  async function resolver(reto, bits) {
    const texto = new TextEncoder();
    for (let base = 0; base < 4e6; base += 256) {
      const lote = await Promise.all(Array.from({ length: 256 }, (_, i) => crypto.subtle.digest('SHA-256', texto.encode(reto + ':' + (base + i)))));
      const i = lote.findIndex((r) => new DataView(r).getUint32(0) >>> (32 - bits) === 0);
      if (i >= 0) return base + i;
    }
    throw new Error('No se pudo verificar el formulario. Recarga la página.');
  }

  // ---------- Modo nube (Supabase) ----------
  const cargar = (src) => new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar ' + src));
    document.head.appendChild(s);
  });
  const fallo = (error) => {
    if (!error) return;
    const m = String(error.message || error);
    const traducciones = [[/Invalid login credentials/i, 'Correo o contraseña incorrectos.'], [/already registered/i, 'Ese correo ya está registrado.'], [/Email not confirmed/i, 'Confirma tu correo antes de entrar.'], [/Failed to fetch/i, 'Sin conexión con la base de datos. Intenta de nuevo.'], [/email address not authorized|error sending confirmation/i, 'No se pudo enviar el correo de confirmación. Avisa a quien administra el sitio.'], [/rate limit/i, 'Hay demasiados registros en este momento. Intenta más tarde.']];
    const t = traducciones.find((x) => x[0].test(m));
    throw new Error(t ? t[1] : m);
  };

  let reto = null; // promesa con el reto ya resuelto para el próximo registro
  async function pedirReto() {
    const { data, error } = await cliente.functions.invoke('registro', { body: { accion: 'reto' } });
    if (error) {
      if (error.context && error.context.status === 404) return null; // proyecto sin la función
      throw new Error('No se pudo conectar con el registro. Intenta más tarde.');
    }
    const recibido = Date.now();
    return { reto: data.reto, nonce: await resolver(data.reto, data.dificultad), recibido };
  }

  async function altaConFuncion(datos, reintento) {
    const actual = reto || pedirReto();
    reto = null; // cada reto sirve una sola vez
    const r = await actual;
    if (!r) return false;
    const falta = 3500 - (Date.now() - r.recibido);
    if (falta > 0) await new Promise((ok) => setTimeout(ok, falta));
    const { error } = await cliente.functions.invoke('registro', {
      body: { email: limpiarCorreo(datos.email), password: datos.password, nombre: datos.nombre.trim(), universidad: datos.universidad || '', carrera: datos.carrera || '', referencia: datos.referencia || '', reto: r.reto, nonce: r.nonce }
    });
    if (!error) return true;
    const respuesta = error.context;
    const cuerpo = respuesta && respuesta.json ? await respuesta.json().catch(() => null) : null;
    if (cuerpo && cuerpo.codigo === 'reto' && !reintento) return altaConFuncion(datos, true);
    remoto.preparar();
    throw new Error((cuerpo && cuerpo.error) || 'No se pudo crear la cuenta. Intenta más tarde.');
  }

  async function leerPerfil(authUser) {
    if (!authUser) { usuario = null; return; }
    const { data, error } = await cliente.from('perfiles').select(CAMPOS_PERFIL).eq('id', authUser.id).maybeSingle();
    const meta = authUser.user_metadata || {};
    // Sin conexión se usa el último perfil que se leyó en este dispositivo.
    const copia = error ? store.get('ea_perfil', null) : null;
    usuario = publico(Object.assign({ id: authUser.id, email: authUser.email, nombre: meta.nombre || 'Alumno' }, data || (copia && copia.id === authUser.id ? copia : {})));
    if (data) store.set('ea_perfil', usuario);
  }

  /* La sesión y el último perfil leídos en este dispositivo, para abrir cuando no hay conexión. */
  function sesionGuardada() {
    const ref = new URL(cfg.supabaseUrl).hostname.split('.')[0];
    const guardada = store.get('sb-' + ref + '-auth-token', null);
    const copia = store.get('ea_perfil', null);
    return guardada && guardada.user && copia && copia.id === guardada.user.id ? publico(copia) : null;
  }

  const remoto = {
    async iniciar() {
      await cargar(base + 'vendor/supabase.js');
      cliente = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      const abrir = cliente.auth.getSession().then(async ({ data, error }) => {
        await leerPerfil(data.session && data.session.user);
        // Sin conexión no se puede renovar una sesión vencida, pero sigue siendo la misma cuenta.
        if (!usuario && (!navigator.onLine || (error && error.name === 'AuthRetryableFetchError'))) usuario = sesionGuardada();
      });
      // Con mala señal no se espera más de 5 segundos: se abre con lo guardado y se corrige al llegar la respuesta.
      const copia = sesionGuardada();
      const tarde = copia && await Promise.race([abrir.then(() => false), new Promise((ok) => setTimeout(ok, 5000, true))]);
      if (tarde) {
        usuario = copia;
        abrir.then(avisar, (e) => console.warn(e));
      } else await abrir;
      cliente.auth.onAuthStateChange((evento, sesion) => {
        if (evento === 'TOKEN_REFRESHED') setTimeout(subirPendientes, 0);
        if (evento === 'SIGNED_OUT') { usuario = null; avisar(); }
        else if (evento === 'SIGNED_IN' && (!usuario || usuario.id !== sesion.user.id)) setTimeout(() => leerPerfil(sesion.user).then(avisar), 0);
      });
    },
    preparar() {
      if (reto) return;
      reto = pedirReto();
      reto.catch(() => { reto = null; });
    },
    async registrar(datos) {
      validar(datos);
      // Alta por la función "registro" (sin correo de confirmación). Si el proyecto no la tiene, registro normal.
      if (await altaConFuncion(datos)) {
        await remoto.entrar(datos.email, datos.password);
        return { confirmarCorreo: false };
      }
      const { data, error } = await cliente.auth.signUp({
        email: limpiarCorreo(datos.email), password: datos.password,
        options: { data: { nombre: datos.nombre.trim(), universidad: datos.universidad || '', carrera: datos.carrera || '' } }
      });
      fallo(error);
      if (data.session) await leerPerfil(data.user);
      return { confirmarCorreo: !data.session };
    },
    async entrar(email, password) {
      const { data, error } = await cliente.auth.signInWithPassword({ email: limpiarCorreo(email), password });
      fallo(error);
      await leerPerfil(data.user);
    },
    async salir() { await cliente.auth.signOut(); store.remove('ea_perfil'); usuario = null; },
    async actualizar(patch) {
      const cambios = limpiar(patch);
      const { error } = await cliente.from('perfiles').update(cambios).eq('id', usuario.id);
      fallo(error);
      usuario = Object.assign({}, usuario, cambios);
    },
    async eliminar() {
      const { error } = await cliente.rpc('eliminar_mi_cuenta');
      fallo(error);
      store.set('ea_intentos', store.get('ea_intentos', []).filter((x) => x.user !== usuario.id));
      store.remove('ea_notas:' + usuario.id);
      store.remove('ea_perfil');
      await cliente.auth.signOut({ scope: 'local' });
      usuario = null;
    },
    async progreso() {
      const [insignias, objetos] = await Promise.all([
        cliente.rpc('mis_insignias'),
        cliente.from('objetos_usuario').select('objeto_id,ganado').eq('user_id', usuario.id)
      ]);
      fallo(insignias.error);
      fallo(objetos.error);
      return {
        insignias: insignias.data.map((i) => ({ id: i.insignia, valor: i.valor, meta: i.meta, ganada: i.ganada })),
        objetos: objetos.data.map((o) => o.objeto_id)
      };
    },
    async guardar(i) {
      const { error } = await cliente.from('intentos').insert({
        id: i.id, user_id: usuario.id, universidad: i.u, variante: i.v, modo: i.modo, version: i.code, semilla: i.seed,
        total: i.total, correctas: i.correctas, contestadas: i.contestadas, duracion: i.duracion, secciones: i.secciones, detalle: i.detalle
      });
      if (error && error.code === '23505') return; // ya estaba en la base
      fallo(error);
    },
    async intentos() {
      const { data, error } = await cliente.from('intentos')
        .select('id,universidad,variante,modo,version,semilla,total,correctas,contestadas,duracion,secciones,detalle,creado')
        .eq('user_id', usuario.id).order('creado', { ascending: false }).limit(100);
      fallo(error);
      return data.map((d) => ({ id: d.id, user: usuario.id, ts: Date.parse(d.creado), u: d.universidad, v: d.variante, modo: d.modo, code: d.version, seed: d.semilla, total: d.total, correctas: d.correctas, contestadas: d.contestadas, duracion: d.duracion, secciones: d.secciones, detalle: d.detalle }));
    }
  };

  const impl = nube ? remoto : local;

  let listo = null;
  db.listo = () => {
    if (!listo) {
      listo = impl.iniciar().catch((e) => {
        console.warn('Base de datos no disponible:', e);
        db.error = e.message;
      }).then(() => { avisar(); subirPendientes(); return usuario; });
    }
    return listo;
  };

  const exigir = () => { if (!usuario) throw new Error('Inicia sesión primero.'); };
  const disponible = () => { if (nube && !cliente) throw new Error(db.error || 'La base de datos no está disponible.'); };

  db.registrar = async (d) => { await db.listo(); disponible(); const r = await impl.registrar(d); avisar(); return r; };
  // Al abrir el formulario de registro se va resolviendo el reto anti-bots.
  db.prepararRegistro = async () => { await db.listo(); if (nube && cliente) impl.preparar(); };
  db.entrar = async (e, p) => { await db.listo(); disponible(); await impl.entrar(e, p); avisar(); };
  db.salir = async () => { await db.listo(); await impl.salir(); avisar(); };
  db.actualizarPerfil = async (p) => { await db.listo(); exigir(); await impl.actualizar(p); avisar(); };
  db.eliminarCuenta = async () => { await db.listo(); exigir(); await impl.eliminar(); avisar(); };

  /* Avance de insignias y objetos conseguidos; null si no hay base de datos o sesión. */
  db.progreso = async () => { await db.listo(); return usuario && (!nube || cliente) ? impl.progreso() : null; };

  /* El historial siempre se guarda en el dispositivo; con sesión iniciada en la nube, además en la base de datos. */
  db.guardarIntento = async (intento) => {
    await db.listo();
    const i = Object.assign({ id: uid(), ts: Date.now() }, intento, { user: usuario ? usuario.id : null });
    const lista = store.get('ea_intentos', []);
    lista.unshift(i);
    // Si no cabe, se descarta el detalle de los intentos más antiguos.
    let recorte = lista.slice(0, 60);
    while (!store.set('ea_intentos', recorte) && recorte.length > 1) recorte = recorte.slice(0, Math.ceil(recorte.length / 2));
    if (usuario && nube) {
      try {
        if (!cliente) throw new Error('Sin conexión con la base de datos.');
        await impl.guardar(i);
      } catch (e) {
        marcar(i.id, true); // se sube cuando vuelva la conexión
        throw e;
      }
    }
    return i;
  };

  const marcar = (id, pendiente) => store.set('ea_intentos', store.get('ea_intentos', []).map((x) => (x.id === id ? Object.assign({}, x, { pendiente }) : x)));

  let subiendo = false;
  async function subirPendientes() {
    if (subiendo || !(nube && cliente && usuario) || !navigator.onLine) return;
    subiendo = true;
    // Sin una sesión renovada la base rechazaría el envío: se intenta cuando la haya.
    const { data } = await cliente.auth.getSession();
    if (!data.session) { subiendo = false; return; }
    for (const i of store.get('ea_intentos', []).filter((x) => x.pendiente && x.user === usuario.id)) {
      try {
        await impl.guardar(i);
        marcar(i.id, false);
      } catch (e) {
        console.warn('Simulacro pendiente de subir:', e);
      }
    }
    subiendo = false;
  }
  window.addEventListener('online', subirPendientes);

  db.intentos = async () => {
    await db.listo();
    const propios = store.get('ea_intentos', []).filter((i) => i.user === (usuario ? usuario.id : null));
    if (!(usuario && nube && cliente)) return propios;
    await subirPendientes();
    let remotos;
    try {
      remotos = await impl.intentos();
    } catch (e) {
      return propios; // sin conexión: lo de este dispositivo
    }
    const ids = new Set(remotos.map((i) => i.id));
    return remotos.concat(propios.filter((i) => !ids.has(i.id))).sort((a, b) => b.ts - a.ts);
  };

  /* Marca como vistos los reactivos de intentos hechos en otros dispositivos. */
  db.sincronizarVistas = async () => {
    if (!EA.vistas) return;
    const lista = await db.intentos();
    const mapa = {};
    lista.forEach((i) => (i.detalle || []).forEach((d) => {
      const t = Math.floor(i.ts / 1000);
      const previo = mapa[d.id] || [0, 0];
      mapa[d.id] = [previo[0] + 1, Math.max(previo[1], t)];
    }));
    EA.vistas.merge(mapa);
  };
})();
