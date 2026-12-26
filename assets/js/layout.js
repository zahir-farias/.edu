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

  // Mascota: el óvalo relleno de la hoja de respuestas, que "anda". Dibujo propio.
  function mascota(pose) {
    const t = 'stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
    const marca = pose === 'marca';
    const piernas = pose === 'anda' || marca
      ? '<path class="pierna" d="M48 86 38 103H27"/><path class="pierna" d="M72 86l5 17h12"/>'
      : '<path d="M48 88v16H38"/><path d="M72 88v16h10"/>';
    const brazos = {
      anda: '<path d="M23 60 9 72"/><path d="M97 56l14-10"/>',
      saluda: '<path d="M23 60 10 72"/><path class="brazo" d="M96 48l15-20"/>',
      celebra: '<path class="brazo-i" d="M25 40 10 22"/><path class="brazo" d="M95 40l15-18"/>',
      escribe: '<path d="M23 60 10 70"/><path class="mano" d="M97 58l10 14"/>',
      piensa: '<path d="M23 60 11 74"/><path d="M98 62l8 12-22 2"/>',
      lee: ''
    }[pose] || '';
    const mira = pose === 'piensa' ? [3, -5] : pose === 'lee' ? [0, 5] : pose === 'escribe' ? [4, 4] : [2, 1];
    const ojos = [50, 72].map((x) => `<ellipse cx="${x}" cy="46" rx="9" ry="11" fill="var(--ea-paper)"/><circle class="pupila" cx="${x + mira[0]}" cy="${46 + mira[1]}" r="4.5" fill="currentColor"/>`).join('');
    const boca = pose === 'celebra'
      ? '<path d="M50 62h24c0 9-5 15-12 15s-12-6-12-15z" fill="var(--ea-paper)"/>'
      : `<path d="${pose === 'piensa' ? 'M54 69h14' : 'M52 65q10 9 21-1'}" stroke="var(--ea-paper)" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
    const extra = pose === 'lee'
      ? '<path d="M24 72l36 10 36-10v24l-36 10-36-10z" fill="#ffd84d" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M60 82v24" stroke="#0b1f4d" stroke-width="3"/><path class="hoja-mascota" d="M60 83l30-8v22l-30 9z" fill="#fff3b0" stroke="#0b1f4d" stroke-width="2" stroke-linejoin="round"/>'
      : pose === 'piensa' ? '<g class="duda"><path d="M103 12c2-9 16-8 15 1-1 6-7 6-7 12" stroke="#f5b800" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="111" cy="35" r="3.5" fill="#f5b800"/></g>'
      : pose === 'escribe' ? '<g class="lapiz"><path d="M101 92l16-34 9 4-16 34-10 7z" fill="#ffd84d" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M100 103l1-11 9 4z" fill="currentColor"/></g>'
      : pose === 'celebra' ? '<path class="chispas" d="M4 46l9 4M116 46l-9 4M60 2v8M31 5l4 8M89 5l-4 8" stroke="#f5b800" stroke-width="5" stroke-linecap="round"/>' : '';
    return `<svg class="ea-bolita ea-${marca ? 'marca-logo' : pose}" viewBox="${marca ? '14 8 92 100' : '0 0 122 112'}" aria-hidden="true" focusable="false"><g ${t}>${piernas}</g><g class="cuerpo"><g ${t}>${brazos}</g><circle cx="60" cy="52" r="40" fill="currentColor"/><path d="M29 41l18-18M27 55l12-11M82 82l11-14" stroke="var(--ea-paper)" stroke-opacity=".22" stroke-width="4" stroke-linecap="round"/><g class="ojos">${ojos}</g>${boca}${extra}</g></svg>`;
  }
  window.EA = window.EA || {};
  window.EA.mascota = mascota;
  document.querySelectorAll('[data-mascota]').forEach((el) => { el.innerHTML = mascota(el.dataset.mascota); });

  // La mascota brinca al tocarla.
  document.addEventListener('click', (e) => {
    const m = e.target.closest('svg.ea-bolita');
    if (!m || m.closest('a, button, label, .l3-escena')) return;
    m.classList.remove('ea-brinca');
    void m.getBoundingClientRect();
    m.classList.add('ea-brinca');
  });
  // Sigue el puntero con los ojos (solo con ratón y sin «reducir movimiento»).
  if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    let cuadro = 0;
    document.addEventListener('pointermove', (e) => {
      if (cuadro) return;
      cuadro = requestAnimationFrame(() => {
        cuadro = 0;
        document.querySelectorAll('.ea-mira svg.ea-bolita').forEach((m) => {
          const r = m.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 160);
          m.querySelectorAll('.pupila').forEach((p) => { p.style.transform = `translate(${(dx / d) * 4 * f - 2}px, ${(dy / d) * 4 * f - 1}px)`; });
        });
      });
    }, { passive: true });
  }

  const header = document.getElementById('ea-header');
  if (header) {
    header.innerHTML = `
      <header class="fixed top-3 md:top-5 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none">
        <nav class="pointer-events-auto w-full max-w-5xl h-14 md:h-16 bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 rounded-full flex items-center justify-between px-4 md:px-6 shadow-[0_10px_30px_rgb(11,31,77,0.10)]" aria-label="Principal">
          <div class="flex items-center gap-8">
            <a class="flex items-center gap-2" href="index.html">
              ${mascota('marca')}
              <span class="font-bold tracking-tight">EstudiandoAndo</span>
            </a>
            <div class="hidden md:flex items-center gap-1 text-sm font-medium">
              ${ENLACES.slice(0, 4).map(([k, href, t]) => `<a href="${href}" class="px-3 py-1.5 rounded-full transition-[opacity,background-color] ${k === pagina ? 'opacity-100 font-bold bg-black/10 dark:bg-white/10' : 'opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10'}"${k === pagina ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-2 md:gap-3">
            <button type="button" id="ea-notas" class="relative w-9 h-9 rounded-full grid place-items-center hover:bg-black/5 dark:hover:bg-white/10" aria-label="Mis apuntes" title="Mis apuntes">
              <svg class="ea-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14a1 1 0 0 1 1 1v11l-6 6H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 21v-5a1 1 0 0 1 1-1h5M8 8h8M8 12h5"/></svg><b class="ea-insignia" hidden></b>
            </button>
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
      ${pagina === 'comunidad' ? '' : '<div class="ea-paseo" aria-hidden="true"><span>' + mascota('anda') + '</span></div>'}
      <footer class="border-t border-black/10 dark:border-white/10 pt-10 pb-28 md:pb-10 px-6">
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
