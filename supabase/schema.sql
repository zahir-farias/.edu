-- EstudiandoAndo: base de datos en Supabase (plan gratuito).
-- Pega todo el archivo en SQL Editor y ejecútalo. Se puede ejecutar más de una vez.
--
-- Después de crear tu cuenta en el sitio, hazte administrador (cambia el correo):
--   update public.perfiles set rol = 'admin'
--   where id = (select id from auth.users where email = 'tu-correo@ejemplo.com');

-- ---------- Tablas ----------
create table if not exists public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 2 and 40),
  universidad text not null default '' check (char_length(universidad) <= 20),
  carrera text not null default '' check (char_length(carrera) <= 80),
  rol text not null default 'alumno' check (rol in ('alumno', 'moderador', 'admin')),
  silenciado_hasta timestamptz,
  creado timestamptz not null default now()
);

create table if not exists public.intentos (
  id text primary key check (char_length(id) <= 64),
  user_id uuid not null references auth.users (id) on delete cascade,
  universidad text not null check (char_length(universidad) <= 20),
  variante text not null default '' check (char_length(variante) <= 40),
  modo text not null default 'simulacro' check (char_length(modo) <= 20),
  version text not null default '' check (char_length(version) <= 16),
  semilla bigint not null default 0,
  total int not null check (total between 0 and 400),
  correctas int not null check (correctas between 0 and 400),
  contestadas int not null check (contestadas between 0 and 400),
  duracion int not null default 0 check (duracion >= 0),
  secciones jsonb not null default '[]' check (pg_column_size(secciones) < 20000),
  detalle jsonb not null default '[]' check (pg_column_size(detalle) < 300000),
  creado timestamptz not null default now()
);
create index if not exists intentos_usuario on public.intentos (user_id, creado desc);

create table if not exists public.canales (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  categoria text not null,
  nombre text not null,
  tema text not null default '',
  tipo text not null default 'texto' check (tipo in ('texto', 'anuncios')),
  orden int not null default 0
);

create table if not exists public.mensajes (
  id bigint generated always as identity primary key,
  canal_id text not null references public.canales (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  autor text not null default '',
  autor_rol text not null default 'alumno',
  contenido text not null check (char_length(contenido) <= 2000),
  respuesta_a bigint references public.mensajes (id) on delete set null,
  creado timestamptz not null default now(),
  editado timestamptz,
  borrado boolean not null default false
);
create index if not exists mensajes_canal on public.mensajes (canal_id, id desc);
create index if not exists mensajes_usuario on public.mensajes (user_id, creado desc);

create table if not exists public.reacciones (
  mensaje_id bigint not null references public.mensajes (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  emoji text not null check (emoji in ('👍', '❤️', '😂', '🎉', '🤔', '✅')),
  primary key (mensaje_id, user_id, emoji)
);

create table if not exists public.reportes (
  id bigint generated always as identity primary key,
  mensaje_id bigint not null references public.mensajes (id) on delete cascade,
  reporta uuid not null default auth.uid() references auth.users (id) on delete cascade,
  motivo text not null default '' check (char_length(motivo) <= 500),
  resuelto boolean not null default false,
  creado timestamptz not null default now(),
  unique (mensaje_id, reporta)
);

create table if not exists public.bloqueos (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  bloqueado uuid not null references auth.users (id) on delete cascade,
  primary key (user_id, bloqueado)
);

-- Moderación: expulsiones y mensajes ocultos por reportes.
alter table public.perfiles add column if not exists expulsado boolean not null default false;
alter table public.mensajes add column if not exists oculto boolean not null default false;
create table if not exists public.mensajes_ocultos (
  mensaje_id bigint primary key references public.mensajes (id) on delete cascade,
  contenido text not null
);

-- Filtro de palabras (como las reglas de AutoMod). Edítalo desde el Table Editor.
create table if not exists public.palabras_bloqueadas (palabra text primary key);
insert into public.palabras_bloqueadas (palabra) values
  ('pendejo'), ('pendeja'), ('puto'), ('puta'), ('verga'), ('chinga'), ('chingada'), ('chingas'),
  ('mierda'), ('idiota'), ('imbecil'), ('estupido'), ('estupida'), ('marica'), ('joto')
on conflict do nothing;

-- ---------- Funciones ----------
create or replace function public.es_mod() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfiles where id = auth.uid() and rol in ('moderador', 'admin'));
$$;

create or replace function public.esta_expulsado() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfiles where id = auth.uid() and expulsado);
$$;

create or replace function public.tiene_enlace(t text) returns boolean
language sql immutable set search_path = '' as $$
  select t ~* '(https?://|www\.|[a-z0-9-]+\.(com|net|org|mx|io|ly|me|xyz|info|top|link|click|site|online|shop)\M)';
$$;

create or replace function public.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_nombre text := trim(coalesce(new.raw_user_meta_data ->> 'nombre', ''));
begin
  insert into public.perfiles (id, nombre, universidad, carrera)
  values (
    new.id,
    case when char_length(v_nombre) >= 2 then left(v_nombre, 40) else 'Alumno' end,
    left(coalesce(new.raw_user_meta_data ->> 'universidad', ''), 20),
    left(coalesce(new.raw_user_meta_data ->> 'carrera', ''), 80)
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.crear_perfil();

-- Conserva los 40 intentos más recientes de cada alumno para no llenar el plan gratuito.
create or replace function public.recortar_intentos() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.intentos where id in (
    select id from public.intentos where user_id = new.user_id order by creado desc, id offset 40
  );
  return null;
end $$;

drop trigger if exists tras_guardar_intento on public.intentos;
create trigger tras_guardar_intento after insert on public.intentos
  for each row execute function public.recortar_intentos();

create or replace function public.revisar_texto(t text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  limpio text := translate(lower(t), 'áéíóúü', 'aeiouu');
begin
  if char_length(trim(t)) = 0 then
    raise exception 'El mensaje está vacío.';
  end if;
  if exists (select 1 from public.palabras_bloqueadas p
             where limpio ~ ('\y' || translate(lower(p.palabra), 'áéíóúü', 'aeiouu') || 's?\y')) then
    raise exception 'Tu mensaje contiene una palabra no permitida.';
  end if;
  if t ~ '(^|[^0-9])([0-9][ .-]?){9}[0-9]([^0-9]|$)' then
    raise exception 'Por seguridad no compartas números de teléfono.';
  end if;
end $$;

create or replace function public.antes_de_publicar() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  p public.perfiles;
begin
  select * into p from public.perfiles where id = auth.uid();
  if p.id is null then
    raise exception 'Inicia sesión para escribir.';
  end if;
  if p.expulsado then
    raise exception 'Tu acceso a la comunidad fue suspendido.';
  end if;
  if p.silenciado_hasta > now() then
    raise exception 'Estás silenciado temporalmente por moderación.';
  end if;
  if p.rol = 'alumno' and exists (select 1 from public.canales c where c.id = new.canal_id and c.tipo = 'anuncios') then
    raise exception 'Solo moderación puede publicar en este canal.';
  end if;
  -- Antispam: hasta 6 mensajes cada 10 segundos.
  if (select count(*) from public.mensajes m where m.user_id = p.id and m.creado > now() - interval '10 seconds') >= 6 then
    raise exception 'Vas muy rápido. Espera unos segundos.';
  end if;
  if p.rol = 'alumno' then
    -- Cuentas del primer día: sin enlaces y a un ritmo menor.
    if p.creado > now() - interval '24 hours' then
      if public.tiene_enlace(new.contenido) then
        raise exception 'Las cuentas nuevas no pueden compartir enlaces durante el primer día.';
      end if;
      if (select count(*) from public.mensajes m where m.user_id = p.id and m.creado > now() - interval '1 minute') >= 8 then
        raise exception 'Tu cuenta es nueva: espera un minuto antes de seguir escribiendo.';
      end if;
    end if;
    if char_length(trim(new.contenido)) >= 15 and exists (
      select 1 from public.mensajes m where m.user_id = p.id and m.creado > now() - interval '10 minutes'
        and lower(trim(m.contenido)) = lower(trim(new.contenido))) then
      raise exception 'Ya enviaste ese mensaje.';
    end if;
  end if;
  perform public.revisar_texto(new.contenido);
  if new.respuesta_a is not null and not exists (
    select 1 from public.mensajes m where m.id = new.respuesta_a and m.canal_id = new.canal_id) then
    new.respuesta_a := null;
  end if;
  -- El autor y la fecha los pone el servidor; el navegador no puede falsificarlos.
  new.user_id := p.id;
  new.autor := p.nombre;
  new.autor_rol := p.rol;
  new.creado := now();
  new.editado := null;
  new.borrado := false;
  new.oculto := false;
  return new;
end $$;

drop trigger if exists antes_de_publicar on public.mensajes;
create trigger antes_de_publicar before insert on public.mensajes
  for each row execute function public.antes_de_publicar();

create or replace function public.antes_de_editar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Ocultar, restaurar o expulsar lo marcan las funciones de moderación.
  if current_setting('ea.interno', true) = '1' then
    return new;
  end if;
  -- Cambios internos del servidor (p. ej. al borrar un mensaje citado).
  if new.contenido is not distinct from old.contenido and new.borrado = old.borrado then
    return new;
  end if;
  if old.borrado then
    raise exception 'El mensaje ya fue eliminado.';
  end if;
  if new.borrado then
    new.contenido := '';
    new.oculto := false;
    delete from public.mensajes_ocultos where mensaje_id = old.id;
    return new;
  end if;
  if old.oculto then
    raise exception 'Este mensaje está en revisión.';
  end if;
  if old.user_id is distinct from auth.uid() then
    raise exception 'Solo el autor puede editar su mensaje.';
  end if;
  if exists (select 1 from public.perfiles where id = auth.uid() and silenciado_hasta > now()) then
    raise exception 'Estás silenciado temporalmente por moderación.';
  end if;
  perform public.revisar_texto(new.contenido);
  if public.tiene_enlace(new.contenido) and exists (
    select 1 from public.perfiles where id = auth.uid() and rol = 'alumno' and creado > now() - interval '24 hours') then
    raise exception 'Las cuentas nuevas no pueden compartir enlaces durante el primer día.';
  end if;
  new.editado := now();
  return new;
end $$;

drop trigger if exists antes_de_editar on public.mensajes;
create trigger antes_de_editar before update on public.mensajes
  for each row execute function public.antes_de_editar();

-- Hasta 10 reportes por hora por persona.
create or replace function public.antes_de_reportar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.reportes r where r.reporta = auth.uid() and r.creado > now() - interval '1 hour') >= 10 then
    raise exception 'Ya enviaste muchos reportes. Intenta más tarde.';
  end if;
  new.creado := now();
  new.resuelto := false;
  return new;
end $$;

drop trigger if exists antes_de_reportar on public.reportes;
create trigger antes_de_reportar before insert on public.reportes
  for each row execute function public.antes_de_reportar();

-- Con reportes de 3 cuentas (de más de un día), el mensaje se oculta hasta que moderación lo revise.
create or replace function public.tras_reportar() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  m public.mensajes;
begin
  select * into m from public.mensajes where id = new.mensaje_id;
  if m.id is null or m.borrado or m.oculto or m.autor_rol <> 'alumno' then
    return null;
  end if;
  if (select count(*) from public.reportes r join public.perfiles p on p.id = r.reporta
      where r.mensaje_id = m.id and not r.resuelto and p.creado < now() - interval '1 day') >= 3 then
    insert into public.mensajes_ocultos (mensaje_id, contenido) values (m.id, m.contenido) on conflict do nothing;
    perform set_config('ea.interno', '1', true);
    update public.mensajes set oculto = true, contenido = '' where id = m.id;
    perform set_config('ea.interno', '', true);
  end if;
  return null;
end $$;

drop trigger if exists tras_reportar on public.reportes;
create trigger tras_reportar after insert on public.reportes
  for each row execute function public.tras_reportar();

-- Descartar un reporte: el mensaje vuelve a verse.
create or replace function public.restaurar(mensaje bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_mod() then
    raise exception 'Solo moderación.';
  end if;
  perform set_config('ea.interno', '1', true);
  update public.mensajes m set contenido = o.contenido, oculto = false
    from public.mensajes_ocultos o where m.id = mensaje and o.mensaje_id = m.id;
  perform set_config('ea.interno', '', true);
  delete from public.mensajes_ocultos where mensaje_id = mensaje;
  update public.reportes set resuelto = true where mensaje_id = mensaje;
end $$;

-- Expulsar: deja de ver y de escribir en la comunidad, y se borra lo que publicó.
create or replace function public.expulsar(usuario uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_mod() then
    raise exception 'Solo moderación.';
  end if;
  update public.perfiles set expulsado = true where id = usuario and rol = 'alumno';
  if not found then
    raise exception 'Solo se puede expulsar a un alumno.';
  end if;
  delete from public.mensajes_ocultos where mensaje_id in (select id from public.mensajes where user_id = usuario);
  perform set_config('ea.interno', '1', true);
  update public.mensajes set borrado = true, oculto = false, contenido = '' where user_id = usuario and not borrado;
  perform set_config('ea.interno', '', true);
  delete from public.reacciones where user_id = usuario;
  update public.reportes set resuelto = true where mensaje_id in (select id from public.mensajes where user_id = usuario);
end $$;

create or replace function public.readmitir(usuario uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_mod() then
    raise exception 'Solo moderación.';
  end if;
  update public.perfiles set expulsado = false where id = usuario;
end $$;

create or replace function public.silenciar(usuario uuid, minutos int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_mod() then
    raise exception 'Solo moderación.';
  end if;
  update public.perfiles
  set silenciado_hasta = now() + make_interval(mins => greatest(0, least(minutos, 43200)))
  where id = usuario and rol = 'alumno';
end $$;

create or replace function public.eliminar_mi_cuenta() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'Inicia sesión.';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

-- Las funciones de los disparadores no se llaman desde fuera.
revoke execute on function public.crear_perfil(), public.recortar_intentos(), public.antes_de_publicar(), public.antes_de_editar()
  from public, anon, authenticated;
revoke execute on function public.antes_de_reportar(), public.tras_reportar(), public.tiene_enlace(text)
  from public, anon, authenticated;
revoke execute on function public.esta_expulsado(), public.restaurar(bigint), public.expulsar(uuid), public.readmitir(uuid)
  from public, anon;
grant execute on function public.esta_expulsado(), public.restaurar(bigint), public.expulsar(uuid), public.readmitir(uuid)
  to authenticated;
revoke execute on function public.es_mod() from public, anon;
grant execute on function public.es_mod() to authenticated;
revoke execute on function public.eliminar_mi_cuenta() from public, anon;
revoke execute on function public.silenciar(uuid, int) from public, anon;
revoke execute on function public.revisar_texto(text) from public, anon, authenticated;
grant execute on function public.eliminar_mi_cuenta() to authenticated;
grant execute on function public.silenciar(uuid, int) to authenticated;

-- ---------- Permisos (RLS) ----------
alter table public.perfiles enable row level security;
alter table public.intentos enable row level security;
alter table public.canales enable row level security;
alter table public.mensajes enable row level security;
alter table public.reacciones enable row level security;
alter table public.reportes enable row level security;
alter table public.bloqueos enable row level security;
alter table public.palabras_bloqueadas enable row level security;
alter table public.mensajes_ocultos enable row level security;
revoke all on public.mensajes_ocultos from anon, authenticated;
grant select on public.mensajes_ocultos to authenticated;
drop policy if exists ocultos_mod on public.mensajes_ocultos;
create policy ocultos_mod on public.mensajes_ocultos for select to authenticated using (public.es_mod());

revoke all on public.perfiles, public.intentos, public.canales, public.mensajes,
  public.reacciones, public.reportes, public.bloqueos, public.palabras_bloqueadas from anon, authenticated;

grant select, update (nombre, universidad, carrera) on public.perfiles to authenticated;
grant select, insert, delete on public.intentos to authenticated;
grant select, insert, update, delete on public.canales to authenticated;
grant select, insert (canal_id, contenido, respuesta_a, user_id), update (contenido, borrado) on public.mensajes to authenticated;
grant select, insert, delete on public.reacciones to authenticated;
grant select, insert, update on public.reportes to authenticated;
grant select, insert, delete on public.bloqueos to authenticated;
grant select, insert, delete on public.palabras_bloqueadas to authenticated;

drop policy if exists perfil_ver on public.perfiles;
create policy perfil_ver on public.perfiles for select to authenticated using (id = auth.uid() or public.es_mod());
drop policy if exists perfil_editar on public.perfiles;
create policy perfil_editar on public.perfiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists intentos_ver on public.intentos;
create policy intentos_ver on public.intentos for select to authenticated using (user_id = auth.uid());
drop policy if exists intentos_crear on public.intentos;
create policy intentos_crear on public.intentos for insert to authenticated with check (user_id = auth.uid());
drop policy if exists intentos_borrar on public.intentos;
create policy intentos_borrar on public.intentos for delete to authenticated using (user_id = auth.uid());

drop policy if exists canales_ver on public.canales;
create policy canales_ver on public.canales for select to authenticated using (true);
drop policy if exists canales_admin on public.canales;
create policy canales_admin on public.canales for all to authenticated
  using (exists (select 1 from public.perfiles where id = auth.uid() and rol = 'admin'))
  with check (exists (select 1 from public.perfiles where id = auth.uid() and rol = 'admin'));

drop policy if exists mensajes_ver on public.mensajes;
create policy mensajes_ver on public.mensajes for select to authenticated using (not public.esta_expulsado());
drop policy if exists mensajes_crear on public.mensajes;
create policy mensajes_crear on public.mensajes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists mensajes_editar on public.mensajes;
create policy mensajes_editar on public.mensajes for update to authenticated
  using (user_id = auth.uid() or public.es_mod()) with check (user_id = auth.uid() or public.es_mod());

drop policy if exists reacciones_ver on public.reacciones;
create policy reacciones_ver on public.reacciones for select to authenticated using (not public.esta_expulsado());
drop policy if exists reacciones_crear on public.reacciones;
create policy reacciones_crear on public.reacciones for insert to authenticated with check (user_id = auth.uid() and not public.esta_expulsado());
drop policy if exists reacciones_quitar on public.reacciones;
create policy reacciones_quitar on public.reacciones for delete to authenticated using (user_id = auth.uid());

drop policy if exists reportes_crear on public.reportes;
create policy reportes_crear on public.reportes for insert to authenticated with check (reporta = auth.uid() and not public.esta_expulsado());
drop policy if exists reportes_ver on public.reportes;
create policy reportes_ver on public.reportes for select to authenticated using (public.es_mod());
drop policy if exists reportes_resolver on public.reportes;
create policy reportes_resolver on public.reportes for update to authenticated using (public.es_mod()) with check (public.es_mod());

drop policy if exists bloqueos_propios on public.bloqueos;
create policy bloqueos_propios on public.bloqueos for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists palabras_mod on public.palabras_bloqueadas;
create policy palabras_mod on public.palabras_bloqueadas for all to authenticated using (public.es_mod()) with check (public.es_mod());

-- ---------- Límite de registros (lo usa la función "registro") ----------
create table if not exists public.registros_recientes (
  id bigint generated always as identity primary key,
  origen text not null,
  creado timestamptz not null default now()
);
alter table public.registros_recientes enable row level security;
revoke all on public.registros_recientes from anon, authenticated;

-- Cada reto anti-bots sirve para una sola alta.
alter table public.registros_recientes add column if not exists reto text;
create unique index if not exists registros_reto on public.registros_recientes (reto);

-- Hasta 20 altas por hora desde un mismo origen (una escuela comparte red) y 300 en total.
drop function if exists public.permitir_registro(text);
create or replace function public.permitir_registro(p_origen text, p_reto text) returns text
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.registros_recientes where creado < now() - interval '1 day';
  if exists (select 1 from public.registros_recientes where reto = p_reto) then
    return 'reto';
  end if;
  if (select count(*) from public.registros_recientes where origen = p_origen and creado > now() - interval '1 hour') >= 20
     or (select count(*) from public.registros_recientes where creado > now() - interval '1 hour') >= 300 then
    return 'limite';
  end if;
  insert into public.registros_recientes (origen, reto) values (p_origen, p_reto) on conflict (reto) do nothing;
  if not found then
    return 'reto';
  end if;
  return 'ok';
end $$;
revoke execute on function public.permitir_registro(text, text) from public, anon, authenticated;
grant execute on function public.permitir_registro(text, text) to service_role;

-- ---------- Canales iniciales ----------
insert into public.canales (id, categoria, nombre, tema, tipo, orden) values
  ('anuncios', 'Información', 'anuncios', 'Avisos de la plataforma. Solo moderación publica.', 'anuncios', 1),
  ('reglas', 'Información', 'reglas', 'Respeto, nada de datos personales y nada de filtrar exámenes.', 'anuncios', 2),
  ('general', 'Comunidad', 'general', 'Preséntate y platica sobre tu preparación.', 'texto', 10),
  ('motivacion', 'Comunidad', 'motivación', 'Metas, avances y ánimo.', 'texto', 11),
  ('matematicas', 'Materias', 'matemáticas', 'Dudas de matemáticas.', 'texto', 20),
  ('lectura-y-redaccion', 'Materias', 'lectura-y-redacción', 'Comprensión lectora y redacción.', 'texto', 21),
  ('ciencias', 'Materias', 'ciencias', 'Biología, química y física.', 'texto', 22),
  ('sociales', 'Materias', 'sociales-y-humanidades', 'Historia, literatura, filosofía y más.', 'texto', 23),
  ('uv', 'Universidades', 'uv', 'Universidad Veracruzana.', 'texto', 30),
  ('unam', 'Universidades', 'unam', 'Universidad Nacional Autónoma de México.', 'texto', 31),
  ('ipn', 'Universidades', 'ipn', 'Instituto Politécnico Nacional.', 'texto', 32),
  ('uam', 'Universidades', 'uam', 'Universidad Autónoma Metropolitana.', 'texto', 33),
  ('buap', 'Universidades', 'buap', 'BUAP.', 'texto', 34),
  ('udg', 'Universidades', 'udg', 'Universidad de Guadalajara.', 'texto', 35),
  ('uanl', 'Universidades', 'uanl', 'UANL.', 'texto', 36),
  ('exani', 'Universidades', 'exani-ii', 'UAEMéx, UAEH, TecNM, Normales y otras con EXANI-II.', 'texto', 37),
  ('otras-universidades', 'Universidades', 'otras-universidades', 'Chapingo, UPN y las demás.', 'texto', 38)
on conflict (id) do nothing;

-- ---------- Tiempo real ----------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'mensajes') then
      alter publication supabase_realtime add table public.mensajes;
    end if;
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'reacciones') then
      alter publication supabase_realtime add table public.reacciones;
    end if;
  end if;
end $$;

-- Presencia y "está escribiendo": canal privado, solo para alumnos con sesión.
do $$
begin
  if to_regclass('realtime.messages') is not null then
    drop policy if exists comunidad_leer on realtime.messages;
    create policy comunidad_leer on realtime.messages for select to authenticated
      using ((select realtime.topic()) = 'comunidad' and not public.esta_expulsado());
    drop policy if exists comunidad_escribir on realtime.messages;
    create policy comunidad_escribir on realtime.messages for insert to authenticated
      with check ((select realtime.topic()) = 'comunidad' and not public.esta_expulsado());
  end if;
end $$;
