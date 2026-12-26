/*
 * Base de datos gratuita (Supabase).
 * 1. Crea un proyecto en https://supabase.com (plan Free).
 * 2. En SQL Editor ejecuta supabase/schema.sql.
 * 3. En Project Settings → API copia la URL y la clave "anon" (es pública por diseño;
 *    la seguridad la dan las políticas RLS). NUNCA pongas aquí la clave "service_role".
 * Si se dejan vacías, la plataforma funciona en modo local (datos solo en este dispositivo).
 */
window.EA_CONFIG = {
  supabaseUrl: 'https://ylelzglvllmkkatntlco.supabase.co',
  supabaseAnonKey: 'sb_publishable_4DgUasDoZfIzxjXbK9rYQA_WdsVOgXV',
  // Solo si las noticias se sirven desde otro dominio (por defecto, /api/noticias en Vercel).
  noticiasApi: ''
};
