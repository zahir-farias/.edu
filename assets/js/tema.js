/* Se carga en <head>: aplica el tema antes de pintar. */
(function () {
  'use strict';
  var oscuro = false;
  try {
    oscuro = localStorage.theme === 'dark' || (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (e) { /* sin almacenamiento */ }
  document.documentElement.classList.toggle('dark', oscuro);
  // Color de la barra del navegador en el celular.
  var barra = document.createElement('meta');
  barra.name = 'theme-color';
  document.head.appendChild(barra);
  window.eaColorBarra = function (o) { barra.content = o ? '#081538' : '#0b1f4d'; };
  window.eaColorBarra(oscuro);
  var base = document.currentScript ? document.currentScript.src.replace(/assets\/js\/tema\.js.*$/, '') : '';
  [['icon', 'assets/img/icono.svg'], ['apple-touch-icon', 'assets/img/icono-180.png'], ['manifest', base + 'manifest.webmanifest']].forEach(function (i) {
    var l = document.createElement('link');
    l.rel = i[0];
    l.href = i[1];
    document.head.appendChild(l);
  });
  // App instalable.
  [['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-title', 'Estudiando']].forEach(function (m) {
    var meta = document.createElement('meta');
    meta.name = m[0];
    meta.content = m[1];
    document.head.appendChild(meta);
  });
  // El navegador avisa una sola vez, y puede ser antes de que exista el botón: se guarda.
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.eaInstalacion = e;
    document.dispatchEvent(new Event('ea-instalable'));
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js').catch(function (e) { console.warn('Sin modo sin conexión:', e); });
    });
  }
})();
