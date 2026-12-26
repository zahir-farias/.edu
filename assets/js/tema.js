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
})();
