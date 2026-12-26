/* Datos de la comunidad: Supabase (tiempo real) o modo de prueba en este dispositivo. */
(function () {
  'use strict';
  const EA = window.EA;
  const db = EA.db;
  const PAGINA = 50;

  EA.EMOJIS = ['👍', '❤️', '😂', '🎉', '🤔', '✅'];

  // Los mismos canales que crea supabase/schema.sql (para el modo de prueba).
  const CANALES = [
    ['anuncios', 'Información', 'anuncios', 'Avisos de la plataforma. Solo moderación publica.', 'anuncios'],
    ['reglas', 'Información', 'reglas', 'Respeto, nada de datos personales y nada de filtrar exámenes.', 'anuncios'],
    ['eventos', 'Información', 'eventos', 'Eventos de la comunidad con objetos especiales. Solo administradores publican.', 'eventos'],
    ['general', 'Comunidad', 'general', 'Preséntate y platica sobre tu preparación.'],
    ['motivacion', 'Comunidad', 'motivación', 'Metas, avances y ánimo.'],
    ['matematicas', 'Materias', 'matemáticas', 'Dudas de matemáticas.'],
    ['lectura-y-redaccion', 'Materias', 'lectura-y-redacción', 'Comprensión lectora y redacción.'],
    ['ciencias', 'Materias', 'ciencias', 'Biología, química y física.'],
    ['sociales', 'Materias', 'sociales-y-humanidades', 'Historia, literatura, filosofía y más.'],
    ['uv', 'Universidades', 'uv', 'Universidad Veracruzana.'],
    ['unam', 'Universidades', 'unam', 'Universidad Nacional Autónoma de México.'],
    ['ipn', 'Universidades', 'ipn', 'Instituto Politécnico Nacional.'],
    ['uam', 'Universidades', 'uam', 'Universidad Autónoma Metropolitana.'],
    ['buap', 'Universidades', 'buap', 'BUAP.'],
    ['udg', 'Universidades', 'udg', 'Universidad de Guadalajara.'],
    ['uanl', 'Universidades', 'uanl', 'UANL.'],
    ['exani', 'Universidades', 'exani-ii', 'UAEMéx, UAEH, TecNM, Normales y otras con EXANI-II.'],
    ['otras-universidades', 'Universidades', 'otras-universidades', 'Chapingo, UPN y las demás.']
  ].map(([id, categoria, nombre, tema, tipo], orden) => ({ id, categoria, nombre, tema, tipo: tipo || 'texto', orden }));

  // ---------- Modo de prueba (localStorage + BroadcastChannel entre pestañas) ----------
  function local() {
    const KEY = 'ea_chat';
    const leer = () => EA.store.get(KEY, { seq: 0, mensajes: [], bloqueos: {} });
    const guardar = (d) => {
      d.mensajes = d.mensajes.slice(-600);
      if (!EA.store.set(KEY, d)) throw new Error('No se pudo guardar el mensaje en este navegador.');
    };
    const tubo = 'BroadcastChannel' in window ? new BroadcastChannel('ea-comunidad') : null;
    let escucha = {};
    const avisar = (canal) => { if (tubo) tubo.postMessage({ tipo: 'cambio', canal }); escucha.alCambiar?.(canal); };
    const yo = () => db.usuario();
    const PROHIBIDAS = /\b(pendej[oa]|put[oa]|verga|chinga(da|s)?|mierda|idiota|imbecil|estupid[oa]|marica|joto)s?\b/;
    const revisar = (t) => {
      if (!t.trim()) throw new Error('El mensaje está vacío.');
      if (t.length > 2000) throw new Error('El mensaje supera los 2000 caracteres.');
      if (PROHIBIDAS.test(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) throw new Error('Tu mensaje contiene una palabra no permitida.');
      if (/(^|[^0-9])([0-9][ .-]?){9}[0-9]([^0-9]|$)/.test(t)) throw new Error('Por seguridad no compartas números de teléfono.');
    };
    const buscar = (d, id) => d.mensajes.find((m) => m.id === id);

    return {
      prueba: true,
      async canales() { return CANALES; },
      async mensajes(canal, antes) {
        const d = leer();
        const lista = d.mensajes.filter((m) => m.canal_id === canal && (!antes || m.id < antes));
        const pagina = lista.slice(-PAGINA).map((m) => {
          const c = m.respuesta_a && buscar(d, m.respuesta_a);
          return Object.assign({}, m, { cita: c ? { autor: c.autor, contenido: c.contenido, borrado: c.borrado } : null });
        });
        return { lista: pagina, hayMas: lista.length > pagina.length };
      },
      async ultimos() {
        const out = {};
        leer().mensajes.forEach((m) => { out[m.canal_id] = m.id; });
        return out;
      },
      async enviar(canal, contenido, respuestaA) {
        const u = yo();
        const tipo = CANALES.find((c) => c.id === canal).tipo;
        if (tipo === 'anuncios' && u.rol === 'alumno') throw new Error('Solo moderación puede publicar en este canal.');
        if (tipo === 'eventos' && u.rol !== 'admin') throw new Error('Solo los administradores pueden publicar en este canal.');
        revisar(contenido);
        const d = leer();
        const hace10 = Date.now() - 10000;
        if (d.mensajes.filter((m) => m.user_id === u.id && Date.parse(m.creado) > hace10).length >= 6) throw new Error('Vas muy rápido. Espera unos segundos.');
        d.seq += 1;
        d.mensajes.push({ id: d.seq, canal_id: canal, user_id: u.id, autor: u.nombre, autor_rol: u.rol, contenido, respuesta_a: respuestaA || null, creado: new Date().toISOString(), editado: null, borrado: false, reacciones: [] });
        guardar(d);
        avisar(canal);
      },
      async editar(id, contenido) {
        revisar(contenido);
        const d = leer();
        const m = buscar(d, id);
        if (!m || m.user_id !== yo().id || m.borrado) throw new Error('No puedes editar ese mensaje.');
        m.contenido = contenido;
        m.editado = new Date().toISOString();
        guardar(d);
        avisar(m.canal_id);
      },
      async borrar(id) {
        const d = leer();
        const m = buscar(d, id);
        if (!m || (m.user_id !== yo().id && yo().rol === 'alumno')) throw new Error('No puedes eliminar ese mensaje.');
        m.borrado = true;
        m.contenido = '';
        guardar(d);
        avisar(m.canal_id);
      },
      async reaccionar(id, emoji, quitar) {
        const d = leer();
        const m = buscar(d, id);
        if (!m) return;
        m.reacciones = m.reacciones.filter((r) => !(r.user_id === yo().id && r.emoji === emoji));
        if (!quitar) m.reacciones.push({ user_id: yo().id, emoji });
        guardar(d);
        avisar(m.canal_id);
      },
      async reportar() {},
      async bloqueos() { return leer().bloqueos[yo().id] || []; },
      async bloquear(otro, quitar) {
        const d = leer();
        const set = new Set(d.bloqueos[yo().id] || []);
        if (quitar) set.delete(otro); else set.add(otro);
        d.bloqueos[yo().id] = Array.from(set);
        guardar(d);
      },
      async reportes() { return []; },
      async resolver() {},
      async expulsados() { return []; },
      async expulsar() { throw new Error('Expulsar solo funciona con la base de datos en la nube.'); },
      async readmitir() {},
      async silenciar() { throw new Error('Silenciar solo funciona con la base de datos en la nube.'); },
      async tarjetas(ids) {
        return EA.store.get('ea_usuarios', []).filter((u) => ids.includes(u.id))
          .map(({ id, nombre, rol, pose, color, fondo, frase }) => ({ id, nombre, rol, pose, color, fondo, frase, destacadas: [] }));
      },
      async eventos() { return { lista: [], mios: [] }; },
      async crearEvento() { throw new Error('Los eventos solo funcionan con la base de datos en la nube.'); },
      async cerrarEvento() {},
      async reclamar() { throw new Error('Los eventos solo funcionan con la base de datos en la nube.'); },
      async quitarFrase() {},
      escribiendo(canal) { if (tubo) tubo.postMessage({ tipo: 'escribiendo', canal, id: yo().id, nombre: yo().nombre }); },
      conectar(oyentes) {
        escucha = oyentes;
        if (tubo) {
          tubo.onmessage = (e) => {
            if (e.data.tipo === 'cambio') escucha.alCambiar?.(e.data.canal);
            else if (e.data.tipo === 'escribiendo') escucha.alEscribiendo?.(e.data);
          };
        }
        const u = yo();
        escucha.alPresencia?.([{ id: u.id, nombre: u.nombre, rol: u.rol }]);
      },
      desconectar() { escucha = {}; if (tubo) tubo.onmessage = null; }
    };
  }

  // ---------- Supabase ----------
  function nube() {
    const sb = db.cliente();
    const yo = () => db.usuario();
    let sala = null;
    const ok = ({ data, error }) => {
      if (error) throw new Error(/violates row-level|permission denied/i.test(error.message) ? 'No tienes permiso para hacer eso.' : error.message);
      return data;
    };
    const CAMPOS = 'id,canal_id,user_id,autor,autor_rol,contenido,respuesta_a,creado,editado,borrado,oculto';

    return {
      prueba: false,
      async canales() { return ok(await sb.from('canales').select('id,categoria,nombre,tema,tipo,orden').order('orden')); },
      async mensajes(canal, antes) {
        let q = sb.from('mensajes').select(CAMPOS + ',reacciones(emoji,user_id)').eq('canal_id', canal).order('id', { ascending: false }).limit(PAGINA + 1);
        if (antes) q = q.lt('id', antes);
        const data = ok(await q);
        const hayMas = data.length > PAGINA;
        const lista = data.slice(0, PAGINA).reverse();
        const citados = Array.from(new Set(lista.map((m) => m.respuesta_a).filter(Boolean)));
        if (citados.length) {
          const filas = ok(await sb.from('mensajes').select('id,autor,contenido,borrado').in('id', citados));
          lista.forEach((m) => { m.cita = filas.find((f) => f.id === m.respuesta_a) || null; });
        }
        return { lista, hayMas };
      },
      async ultimos() {
        const data = ok(await sb.from('mensajes').select('id,canal_id').order('id', { ascending: false }).limit(300));
        const out = {};
        data.forEach((m) => { if (!out[m.canal_id]) out[m.canal_id] = m.id; });
        return out;
      },
      async enviar(canal, contenido, respuestaA) { ok(await sb.from('mensajes').insert({ canal_id: canal, contenido, respuesta_a: respuestaA || null, user_id: yo().id })); },
      async editar(id, contenido) { ok(await sb.from('mensajes').update({ contenido }).eq('id', id)); },
      async borrar(id) { ok(await sb.from('mensajes').update({ borrado: true }).eq('id', id)); },
      async reaccionar(id, emoji, quitar) {
        if (quitar) ok(await sb.from('reacciones').delete().eq('mensaje_id', id).eq('user_id', yo().id).eq('emoji', emoji));
        else {
          const { error } = await sb.from('reacciones').insert({ mensaje_id: id, emoji });
          if (error && error.code !== '23505') ok({ error });
        }
      },
      async reportar(id, motivo) {
        const { error } = await sb.from('reportes').insert({ mensaje_id: id, motivo });
        if (error && error.code !== '23505') ok({ error });
      },
      async bloqueos() { return ok(await sb.from('bloqueos').select('bloqueado')).map((b) => b.bloqueado); },
      async bloquear(otro, quitar) {
        if (quitar) ok(await sb.from('bloqueos').delete().eq('user_id', yo().id).eq('bloqueado', otro));
        else {
          const { error } = await sb.from('bloqueos').insert({ bloqueado: otro });
          if (error && error.code !== '23505') ok({ error });
        }
      },
      async reportes() {
        const data = ok(await sb.from('reportes').select('id,motivo,creado,mensaje_id,mensajes(autor,user_id,contenido,canal_id,borrado,oculto)').eq('resuelto', false).order('creado').limit(50));
        const ocultos = data.filter((r) => r.mensajes.oculto).map((r) => r.mensaje_id);
        const originales = ocultos.length ? ok(await sb.from('mensajes_ocultos').select('mensaje_id,contenido').in('mensaje_id', ocultos)) : [];
        return data.map((r) => {
          const o = originales.find((x) => x.mensaje_id === r.mensaje_id);
          return Object.assign({ id: r.id, motivo: r.motivo, mensaje_id: r.mensaje_id }, r.mensajes, o ? { contenido: o.contenido } : null);
        });
      },
      // Descartar un reporte devuelve el mensaje a la vista si estaba oculto.
      async resolver(mensajeId) { ok(await sb.rpc('restaurar', { mensaje: mensajeId })); },
      async expulsados() { return ok(await sb.from('perfiles').select('id,nombre').eq('expulsado', true).order('nombre')); },
      async expulsar(usuario) { ok(await sb.rpc('expulsar', { usuario })); },
      async readmitir(usuario) { ok(await sb.rpc('readmitir', { usuario })); },
      async silenciar(usuario, minutos) { ok(await sb.rpc('silenciar', { usuario, minutos })); },
      async tarjetas(ids) { return ok(await sb.rpc('tarjetas', { ids })); },
      async eventos() {
        const [lista, mios] = await Promise.all([
          sb.from('eventos').select('id,titulo,descripcion,objeto_id,condicion,inicia,termina').order('termina', { ascending: false }).limit(12),
          sb.from('objetos_usuario').select('objeto_id').eq('user_id', yo().id)
        ]);
        return { lista: ok(lista), mios: ok(mios).map((o) => o.objeto_id) };
      },
      async crearEvento(e) { ok(await sb.rpc('crear_evento', { p_titulo: e.titulo, p_descripcion: e.descripcion, p_objeto: e.objeto, p_condicion: e.condicion, p_dias: e.dias })); },
      async cerrarEvento(id) { ok(await sb.rpc('cerrar_evento', { p_evento: id })); },
      async reclamar(id) { return ok(await sb.rpc('reclamar_objeto', { p_evento: id })); },
      async quitarFrase(usuario) { ok(await sb.rpc('quitar_frase', { usuario })); },
      escribiendo(canal) { sala?.send({ type: 'broadcast', event: 'escribiendo', payload: { canal, id: yo().id, nombre: yo().nombre } }); },
      conectar(oyentes) {
        const u = yo();
        sala = sb.channel('comunidad', { config: { private: true, presence: { key: u.id } } });
        sala
          .on('postgres_changes', { event: '*', schema: 'public', table: 'mensajes' }, (p) => oyentes.alCambiar?.(p.new.canal_id, p.eventType === 'INSERT' ? p.new : null))
          .on('postgres_changes', { event: '*', schema: 'public', table: 'reacciones' }, (p) => oyentes.alReaccion?.((p.new && p.new.mensaje_id) || (p.old && p.old.mensaje_id)))
          // La escucha de la base queda activa unos segundos después de conectar: al estarlo, se recupera lo que llegó en medio.
          .on('system', {}, (p) => { if (p.extension === 'postgres_changes' && p.status === 'ok') oyentes.alListo?.(); })
          .on('broadcast', { event: 'escribiendo' }, ({ payload }) => oyentes.alEscribiendo?.(payload))
          .on('presence', { event: 'sync' }, () => oyentes.alPresencia?.(Object.values(sala.presenceState()).map((v) => v[0])))
          .subscribe((estado) => {
            if (estado === 'SUBSCRIBED') sala.track({ id: u.id, nombre: u.nombre, rol: u.rol });
            oyentes.alEstado?.(estado);
          });
      },
      desconectar() { if (sala) { sb.removeChannel(sala); sala = null; } }
    };
  }

  EA.chatDatos = () => (db.modo === 'nube' ? nube() : local());
})();
