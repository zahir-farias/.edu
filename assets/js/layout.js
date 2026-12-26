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

  // Logotipo y mascota: el gatito original de Estudiando, redibujado en vector.
  const COLA = 'M746 320V95C746 42 788 0 840 0C892 0 934 42 934 95V320C934 372 892 414 840 414C788 414 746 372 746 320Z';
  const TRONCO = 'M0 95C0 42 42 0 95 0C115 0 133 5 150 16L283 94L420 18C436 7 450 0 468 0C520 0 562 42 562 95V281C562 332 603 374 654 374C705 374 746 332 746 281L756 320H934V841C934 893 892 935 840 935C788 935 746 893 746 835C746 785 705 750 654 750C603 750 562 785 562 835V841C562 893 520 935 468 935C416 935 374 893 374 841V835C374 785 332 750 281 750C230 750 189 785 189 835V841C189 893 147 935 95 935C42 935 0 893 0 841Z';
  function mascota(pose) {
    const marca = pose === 'marca';
    const mira = { piensa: [14, -26], lee: [0, 30], escribe: [24, 18] }[pose] || [0, 0];
    const ojos = pose === 'celebra'
      ? '<path d="M118 350q53-78 106 0M342 350q53-78 106 0" stroke="var(--ea-paper)" stroke-width="38" stroke-linecap="round" fill="none"/>'
      : [171, 395].map((x) => `<circle class="pupila" cx="${x + mira[0]}" cy="${328 + mira[1]}" r="55" fill="var(--ea-paper)"/>`).join('');
    const extra = pose === 'lee'
      ? '<g class="libro-mascota" stroke="#0b1f4d" stroke-width="26" stroke-linejoin="round"><path d="M110 560l357 100 357-100v240l-357 100-357-100z" fill="#ffd84d"/><path d="M467 660v240" fill="none"/><path class="hoja-mascota" d="M467 668l300-84v220l-300 84z" fill="#fff3b0" stroke-width="16"/></g>'
      : pose === 'piensa' ? '<g class="duda"><path d="M960-40c20-90 160-80 150 10-10 60-70 60-70 120" stroke="#f5b800" stroke-width="50" stroke-linecap="round" fill="none"/><circle cx="1040" cy="190" r="34" fill="#f5b800"/></g>'
      : pose === 'escribe' ? '<g class="lapiz" stroke="#0b1f4d" stroke-width="26" stroke-linejoin="round"><path d="M870 800l170-360 90 42-170 360-105 72z" fill="#ffd84d"/><path d="M865 914l8-112 90 46z" fill="#0b1f4d"/></g>'
      : pose === 'celebra' ? '<path class="chispas" d="M-130 300l90 36M1064 300l-90 36M467-125v80M190-90l50 75M745-90l-50 75" stroke="#f5b800" stroke-width="48" stroke-linecap="round"/>' : '';
    return `<svg class="ea-bolita ea-${marca ? 'marca-logo' : pose}" viewBox="${marca ? '0 0 934 935' : '-150 -140 1300 1120'}" aria-hidden="true" focusable="false"><g class="cuerpo"><path class="cola" d="${COLA}" fill="currentColor"/><path d="${TRONCO}" fill="currentColor"/><g class="ojos">${ojos}</g>${extra}</g></svg>`;
  }
  const logotipo = () => `${mascota('marca')}<span class="ea-palabra" aria-hidden="true">Estudi<b>ando</b></span>`;
  window.EA = window.EA || {};
  window.EA.mascota = mascota;
  window.EA.logotipo = logotipo;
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
          m.querySelectorAll('.pupila').forEach((p) => { p.style.transform = `translate(${(dx / d) * 30 * f}px, ${(dy / d) * 24 * f}px)`; });
        });
      });
    }, { passive: true });
  }

  // Redes oficiales del proyecto.
  const trazo = 'viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const REDES = [
    ['Instagram', 'https://www.instagram.com/estudiandoando.mx/', `<svg ${trazo}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>`],
    ['TikTok', 'https://www.tiktok.com/@estudiandoando.mx/', `<svg ${trazo}><path d="M14 3v12a4.5 4.5 0 1 1-4.5-4.5"/><path d="M14 3c.4 3 2.6 5 5.5 5.2"/></svg>`],
  ];
  const redes = () => REDES.map(([nombre, url, icono]) => `<a class="ea-btn ea-btn-ghost ea-btn-sm" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${nombre} de EstudiandoAndo, se abre en otra pestaña">${icono}${nombre}</a>`).join('');
  document.querySelectorAll('[data-redes]').forEach((el) => { el.innerHTML = redes(); });

  const header = document.getElementById('ea-header');
  if (header) {
    header.innerHTML = `
      <header class="fixed top-3 md:top-5 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none">
        <nav class="pointer-events-auto w-full max-w-5xl h-14 md:h-16 bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 rounded-full flex items-center justify-between px-4 md:px-6 shadow-[0_10px_30px_rgb(11,31,77,0.10)]" aria-label="Principal">
          <div class="flex items-center gap-8">
            <a class="ea-logo" href="index.html" aria-label="Estudiando, inicio">${logotipo()}</a>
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
            <p class="ea-logo mb-3">${logotipo()}</p>
            <p class="ea-muted text-xs leading-relaxed">Proyecto independiente de preparación para el examen de admisión. No está afiliado a ninguna universidad ni a Ceneval. Los reactivos y las guías son material de práctica, no exámenes oficiales; confirma siempre fechas y requisitos en la convocatoria oficial.</p>
            <div class="flex flex-wrap gap-2 mt-4">${redes()}</div>
            <div class="mt-2" data-instalar hidden></div>
          </div>
          <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold ea-muted content-start">
            ${ENLACES.map(([, href, t]) => `<a class="hover:underline" href="${href}">${t}</a>`).join('')}
            <a class="hover:underline" href="cuenta.html#privacidad">Privacidad</a>
          </div>
        </div>
      </footer>`;
  }

  // ---------- Instalar como app ----------
  const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  // En iPhone y iPad no hay botón del navegador: se explica cómo agregarla.
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function pintaInstalar() {
    document.querySelectorAll('[data-instalar]').forEach((el) => {
      el.hidden = instalada || !(window.eaInstalacion || esIOS);
      if (!el.firstElementChild) el.innerHTML = `<button type="button" class="ea-btn ea-btn-ghost ea-btn-sm" data-accion-instalar><svg ${trazo}><path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/></svg>Instalar la app</button>`;
    });
  }
  function pasosIOS() {
    let d = document.getElementById('ea-dialogo-ios');
    if (!d) {
      d = document.createElement('dialog');
      d.id = 'ea-dialogo-ios';
      d.className = 'ea-dialogo-instalar';
      d.innerHTML = '<h2>Instalar en iPhone o iPad</h2><ol><li>Toca el botón <b>Compartir</b> del navegador (el cuadro con una flecha hacia arriba).</li><li>Elige <b>Agregar a pantalla de inicio</b>.</li><li>Toca <b>Agregar</b>.</li></ol><form method="dialog"><button class="ea-btn ea-btn-sm">Entendido</button></form>';
      document.body.appendChild(d);
    }
    d.showModal();
  }
  document.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-accion-instalar]')) return;
    const aviso = window.eaInstalacion;
    if (!aviso) { pasosIOS(); return; }
    window.eaInstalacion = null; // el navegador solo deja usarlo una vez
    aviso.prompt();
    await aviso.userChoice;
    pintaInstalar();
  });
  document.addEventListener('ea-instalable', pintaInstalar);
  window.addEventListener('appinstalled', () => { window.eaInstalacion = null; pintaInstalar(); });
  pintaInstalar();

  // Aviso de que no hay internet.
  const sinRed = document.createElement('p');
  sinRed.className = 'ea-sin-red';
  sinRed.setAttribute('role', 'status');
  sinRed.textContent = 'Sin conexión: las guías y los simuladores siguen funcionando.';
  const pintaRed = () => { sinRed.hidden = navigator.onLine; };
  pintaRed();
  document.body.appendChild(sinRed);
  window.addEventListener('online', pintaRed);
  window.addEventListener('offline', pintaRed);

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
