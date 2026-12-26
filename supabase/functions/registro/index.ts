// Alta de alumnos sin correo de confirmación.
// Crea la cuenta ya confirmada con la API de administración y limita los registros por hora.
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
  const email = String(d.email ?? '').trim().toLowerCase();
  const password = String(d.password ?? '');
  const nombre = String(d.nombre ?? '').trim();
  if (nombre.length < 2 || nombre.length > 40) return responder(400, { error: 'Escribe tu nombre o un apodo (de 2 a 40 letras).' });
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return responder(400, { error: 'Escribe un correo válido.' });
  if (password.length < 8 || password.length > 72) return responder(400, { error: 'La contraseña debe tener de 8 a 72 caracteres.' });

  const origen = req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',').pop()!.trim() || 'sin-dato';
  const limite = await interno('/rest/v1/rpc/permitir_registro', { p_origen: await huella(origen) });
  if (!limite.ok) return responder(500, { error: 'No se pudo crear la cuenta. Intenta más tarde.' });
  if ((await limite.json()) !== true) return responder(429, { error: 'Hay demasiados registros en este momento. Intenta más tarde.' });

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
