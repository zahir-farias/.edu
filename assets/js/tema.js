/* Se carga en <head>: aplica el tema antes de pintar. */
(function () {
  'use strict';
  var oscuro = false;
  try {
    oscuro = localStorage.theme === 'dark' || (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (e) { /* sin almacenamiento */ }
  document.documentElement.classList.toggle('dark', oscuro);
})();
