/* Encabezado, navegación móvil y pie de página compartidos. */
(function () {
  'use strict';
  const pagina = document.body.dataset.page || '';
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ENLACES = [
    ['biblioteca', 'biblioteca.html', 'Biblioteca', 'local_library'],
    ['simuladores', 'aprendizaje.html', 'Simuladores', 'quiz'],
    ['comunidad', 'comunidad.html', 'Comunidad', 'forum'],
    ['noticias', 'noticias.html', 'Noticias', 'newspaper'],
    ['cuenta', 'cuenta.html', 'Cuenta', 'account_circle']
  ];

  const header = document.getElementById('ea-header');
  if (header) {
    header.innerHTML = `
      <header class="fixed top-3 md:top-5 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none">
        <nav class="pointer-events-auto w-full max-w-5xl h-14 md:h-16 bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 rounded-full flex items-center justify-between px-4 md:px-6 shadow-[0_10px_30px_rgb(11,31,77,0.10)]" aria-label="Principal">
          <div class="flex items-center gap-8">
            <a class="flex items-center gap-2" href="index.html">
              <span class="bg-black dark:bg-white text-white dark:text-black w-8 h-8 rounded-full grid place-items-center font-bold text-sm">EA</span>
              <span class="font-bold tracking-tight">EstudiandoAndo</span>
            </a>
            <div class="hidden md:flex items-center gap-1 text-sm font-medium">
              ${ENLACES.slice(0, 4).map(([k, href, t]) => `<a href="${href}" class="px-3 py-1.5 rounded-full transition-[opacity,background-color] ${k === pagina ? 'opacity-100 font-bold bg-black/10 dark:bg-white/10' : 'opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10'}"${k === pagina ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-2 md:gap-3">
            <button type="button" id="ea-tema" class="w-9 h-9 rounded-full grid place-items-center hover:bg-black/5 dark:hover:bg-white/10" aria-label="Cambiar entre tema claro y oscuro">
              <span class="material-symbols-outlined dark:!hidden text-[20px]">dark_mode</span>
              <span class="material-symbols-outlined !hidden dark:!inline-block text-[20px]">light_mode</span>
            </button>
            <span id="ea-sesion" class="hidden md:flex items-center gap-3"></span>
          </div>
        </nav>
      </header>`;
  }

  const sesion = (u) => {
    const el = document.getElementById('ea-sesion');
    if (!el) return;
    el.innerHTML = u
      ? `<a href="cuenta.html" class="ea-btn ea-btn-ghost ea-btn-sm"><span class="material-symbols-outlined text-[18px]">account_circle</span>${esc(u.nombre.split(' ')[0])}</a>`
      : '<a href="cuenta.html" class="text-sm font-medium opacity-70 hover:opacity-100">Iniciar sesión</a><a href="cuenta.html#registro" class="ea-btn ea-btn-sm">Registrarse</a>';
  };

  const movil = document.createElement('nav');
  movil.className = 'ea-movil fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-neutral-900 border-t border-black/10 dark:border-white/10 h-16 flex items-center justify-around px-1 md:hidden';
  movil.setAttribute('aria-label', 'Secciones');
  movil.innerHTML = ENLACES.map(([k, href, t, icono]) => `<a href="${href}" class="flex flex-col items-center gap-0.5 ${k === pagina ? 'opacity-100' : 'opacity-60'}"${k === pagina ? ' aria-current="page"' : ''}><span class="material-symbols-outlined text-[22px] px-3 py-0.5 rounded-full ${k === pagina ? 'bg-black/10 dark:bg-white/10' : ''}">${icono}</span><span class="text-[10px] font-bold">${t}</span></a>`).join('');
  if (!document.body.hasAttribute('data-sin-movil')) document.body.appendChild(movil);

  const pie = document.getElementById('ea-footer');
  if (pie) {
    pie.innerHTML = `
      <footer class="border-t border-black/10 dark:border-white/10 mt-20 pt-10 pb-28 md:pb-10 px-6">
        <div class="max-w-5xl mx-auto flex flex-col md:flex-row gap-6 justify-between text-sm">
          <div class="max-w-md">
            <p class="font-bold mb-2">EstudiandoAndo</p>
            <p class="ea-muted text-xs leading-relaxed">Proyecto independiente de preparación para el examen de admisión. No está afiliado a ninguna universidad ni a Ceneval. Los reactivos y las guías son material de práctica, no exámenes oficiales; confirma siempre fechas y requisitos en la convocatoria oficial.</p>
          </div>
          <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold ea-muted content-start">
            ${ENLACES.map(([, href, t]) => `<a class="hover:underline" href="${href}">${t}</a>`).join('')}
            <a class="hover:underline" href="cuenta.html#privacidad">Privacidad</a>
          </div>
        </div>
      </footer>`;
  }

  document.getElementById('ea-tema')?.addEventListener('click', () => {
    const oscuro = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', oscuro);
    try { localStorage.theme = oscuro ? 'dark' : 'light'; } catch (e) { /* sin almacenamiento */ }
    window.eaColorBarra?.(oscuro);
  });

  const db = window.EA && window.EA.db;
  if (db) {
    db.onCambio(sesion);
    db.listo();
  } else {
    sesion(null);
  }
})();
