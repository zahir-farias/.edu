// Alta de alumnos sin correo de confirmación.
// Crea la cuenta ya confirmada con la API de administración, con filtros contra bots:
// campo trampa, reto firmado con prueba de trabajo, tiempo mínimo y límite de registros por hora.
// También rechaza contraseñas que ya aparecieron en filtraciones (Have I Been Pwned).
// Cuando el proyecto tenga SMTP propio, puede retirarse: el sitio vuelve a usar signUp si no existe.
const URL_BASE = Deno.env.get('SUPABASE_URL')!;
const CLAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-api-version',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};
const responder = (status: number, cuerpo: unknown) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
const interno = (ruta: string, cuerpo: unknown) =>
  fetch(URL_BASE + ruta, {
    method: 'POST',
    headers: { apikey: CLAVE, Authorization: 'Bearer ' + CLAVE, 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo)
  });
const DIFICULTAD = 16; // bits en cero que debe encontrar el navegador
const MINIMO = 3000; // ms: nadie llena el formulario más rápido
const VIGENCIA = 60 * 60 * 1000;

const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');

async function firma(valor: string) {
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(CLAVE), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', clave, new TextEncoder().encode('reto:' + valor))).slice(0, 32);
}

async function retoValido(reto: string, nonce: string) {
  const [ts, id, sello] = reto.split('.');
  if (!ts || !id || !sello || sello !== (await firma(ts + '.' + id))) return false;
  const edad = Date.now() - Number(ts);
  if (!(edad >= MINIMO && edad <= VIGENCIA)) return false;
  const resumen = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(reto + ':' + nonce));
  return new DataView(resumen).getUint32(0) >>> (32 - DIFICULTAD) === 0;
}

// Solo se envían los 5 primeros caracteres del resumen SHA-1, nunca la contraseña.
async function filtrada(password: string) {
  try {
    const h = hex(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password))).toUpperCase();
    const res = await fetch('https://api.pwnedpasswords.com/range/' + h.slice(0, 5), {
      headers: { 'Add-Padding': 'true' },
      signal: AbortSignal.timeout(2500)
    });
    if (!res.ok) return false;
    const resto = h.slice(5);
    return (await res.text()).split('\n').some((l) => l.startsWith(resto) && Number(l.split(':')[1]) > 0);
  } catch (_) {
    return false; // si el servicio no responde, no se bloquea el registro
  }
}

const texto = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

async function huella(valor: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(CLAVE.slice(-16) + valor));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return responder(405, { error: 'Método no permitido.' });

  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch (_) {
    return responder(400, { error: 'Datos inválidos.' });
  }
  if (d.accion === 'reto') {
    const base = Date.now() + '.' + crypto.randomUUID();
    return responder(200, { reto: base + '.' + (await firma(base)), dificultad: DIFICULTAD });
  }
  // Campo invisible en el formulario: una persona lo deja vacío.
  if (String(d.referencia ?? '') !== '') return responder(400, { error: 'No se pudo crear la cuenta.' });

  const email = String(d.email ?? '').trim().toLowerCase();
  const password = String(d.password ?? '');
  const nombre = String(d.nombre ?? '').trim();
  if (nombre.length < 2 || nombre.length > 40) return responder(400, { error: 'Escribe tu nombre o un apodo (de 2 a 40 letras).' });
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return responder(400, { error: 'Escribe un correo válido.' });
  if (password.length < 8 || password.length > 72) return responder(400, { error: 'La contraseña debe tener de 8 a 72 caracteres.' });

  const reto = String(d.reto ?? '');
  if (!(await retoValido(reto, String(d.nonce ?? '')))) {
    return responder(400, { codigo: 'reto', error: 'No pudimos verificar el formulario. Vuelve a enviarlo.' });
  }
  if (await filtrada(password)) {
    return responder(400, { error: 'Esa contraseña apareció en filtraciones de otros sitios. Elige una distinta.' });
  }

  const origen = req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',').pop()!.trim() || 'sin-dato';
  const limite = await interno('/rest/v1/rpc/permitir_registro', { p_origen: await huella(origen), p_reto: reto });
  if (!limite.ok) return responder(500, { error: 'No se pudo crear la cuenta. Intenta más tarde.' });
  const permiso = await limite.json();
  if (permiso === 'reto') return responder(400, { codigo: 'reto', error: 'No pudimos verificar el formulario. Vuelve a enviarlo.' });
  if (permiso !== 'ok') return responder(429, { error: 'Hay demasiados registros en este momento. Intenta más tarde.' });

  const alta = await interno('/auth/v1/admin/users', {
    email,
    password,
    email_confirm: true,
    user_metadata: { nombre, universidad: texto(d.universidad, 20), carrera: texto(d.carrera, 80) }
  });
  if (alta.ok) return responder(200, { ok: true });
  const fallo = await alta.json().catch(() => ({}));
  if (fallo.error_code === 'email_exists' || /already been registered/i.test(fallo.msg || '')) {
    return responder(409, { error: 'Ese correo ya está registrado.' });
  }
  return responder(400, { error: 'No se pudo crear la cuenta. Revisa tus datos.' });
});
