# EstudiandoAndo

Plataforma gratuita de preparación para el examen de admisión: simuladores, guías de estudio, noticias, cuentas y comunidad. Sitio estático (HTML y JavaScript) con una función para noticias.

## Ponerlo en marcha

### 1. Publicar el sitio

- **Vercel** (recomendado): importa el repositorio. `api/noticias.js` se despliega como función sin configuración adicional.
- **GitHub Pages**: el sitio funciona, pero las noticias se piden a la función de Vercel. Si tu dominio de Vercel es otro, cámbialo en `assets/js/config.js` (`noticiasApi`).

Para probar en tu computadora: `python3 -m http.server` y abre `http://localhost:8000` (las noticias necesitan la función de Vercel).

### 2. Activar la base de datos (gratis)

El sitio ya apunta a un proyecto de Supabase (`assets/js/config.js`) con `supabase/schema.sql` aplicado. Con la URL y la clave vacías, las cuentas y el chat funcionan en **modo de prueba**: los datos se quedan en cada navegador.

Para montar otro proyecto:

1. Crea un proyecto en <https://supabase.com> (plan Free).
2. En **SQL Editor**, pega y ejecuta `supabase/schema.sql`.
3. Copia la URL del proyecto y la clave **anon** en `assets/js/config.js`. Nunca uses la clave `service_role`.
4. Publica la función `supabase/functions/registro` (con **Verify JWT** desactivado). Da de alta a los alumnos sin correo de confirmación, porque el correo que trae Supabase solo envía a los miembros de tu equipo. Cuando tengas un servidor de correo propio (SMTP), bórrala y el sitio volverá a pedir confirmación.
   Deja **Confirm email** activado: así nadie puede saltarse los filtros de la función creando cuentas directamente en Supabase. Al configurar SMTP, activa también el captcha de Supabase (Turnstile) antes de abrir el registro normal.
   En **Authentication → URL Configuration**, pon la dirección de tu sitio como *Site URL*.
5. Crea tu cuenta en el sitio y hazte administrador con la instrucción que está al inicio de `supabase/schema.sql`.

El plan gratuito pausa los proyectos sin actividad y tiene límites de correos de confirmación; revísalos antes de una convocatoria con muchos registros.

### 3. Antes de abrirlo al público

- El aviso de privacidad (`cuenta.html`) necesita nombrar a una persona o entidad responsable y un medio de contacto.
- La comunidad tiene menores de edad: asigna moderadores y revisa los reportes.

### Seguridad incluida
- Registro: campo trampa, prueba de trabajo de un solo uso, límite por hora y rechazo de contraseñas filtradas.
- Cuentas nuevas (24 horas): sin enlaces y con menos mensajes por minuto. Nadie puede repetir el mismo texto.
- Moderación: silenciar, expulsar (borra sus mensajes) y ocultar automático con 3 reportes de cuentas de más de un día.
- Perfil: el apodo y la frase pasan el mismo filtro que los mensajes; otros alumnos solo ven lo que devuelve la función `tarjetas`.
- Eventos: en el canal `eventos` solo publican y crean eventos las cuentas con rol `admin`. Los premios (objetos) se entregan desde la base de datos tras comprobar la condición; las insignias las calcula `mis_insignias`. Sus dibujos están en `assets/js/perfil.js`.
- `vercel.json` define las cabeceras de seguridad. Si cambias de proyecto de Supabase, cambia ahí su dirección.
- Activa la verificación en dos pasos en Supabase, GitHub y Vercel.

## Contenido

| Qué | Dónde |
|---|---|
| Instituciones, secciones y reactivos que pide cada una (inglés diagnóstico opcional) | `assets/js/universidades.js` |
| Preguntas fijas y lecturas | `assets/js/banco/` |
| Preguntas generadas (datos aleatorios) | `assets/js/gen/` |
| Figuras, gráficas y mapas | `assets/js/figuras.js`, `assets/js/mapas.js` |
| Teoría y temarios de las guías | `assets/js/libro/` |
| Guías en PDF | `libros/` |

El banco UV viene del proyecto original (con créditos en el sitio). Las demás preguntas y explicaciones son material propio basado en los temarios. No agregues reactivos copiados de guías comerciales ni de exámenes reales.

Algunas estructuras de examen son aproximadas y así se muestran en el sitio. Confírmalas con cada convocatoria.

## Estilos

`assets/css/tw.css` se genera a partir de las clases usadas. Si agregas clases nuevas en HTML o JavaScript, vuelve a generarlo:

```bash
npm install --no-save tailwindcss@3 @tailwindcss/forms
npx tailwindcss -c tailwind.config.js -i assets/css/tw.src.css -o assets/css/tw.css --minify
```

## Comprobaciones

```bash
node tools/probar_examenes.js
node tools/probar_noticias.js
```

Después de cambiar preguntas o teoría, vuelve a generar los PDF (requiere Playwright con Chromium):

```bash
node tools/generar_libros.js
```

## App instalable

El sitio se puede instalar en el teléfono o la computadora (`manifest.webmanifest`) y abre sin conexión: `sw.js` guarda las páginas, los scripts y las letras. Con internet siempre se pide primero la versión nueva.

Después de agregar, quitar o cambiar archivos del sitio, ejecuta `node tools/generar_sw.js` para actualizar la copia sin conexión (`--comprobar` avisa si quedó atrasada).
