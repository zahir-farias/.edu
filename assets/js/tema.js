/* Se carga en <head>: aplica el tema antes de pintar y configura Tailwind. */
(function () {
  'use strict';
  var oscuro = false;
  try {
    oscuro = localStorage.theme === 'dark' || (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (e) { /* sin almacenamiento */ }
  document.documentElement.classList.toggle('dark', oscuro);
  if (window.tailwind) {
    window.tailwind.config = {
      darkMode: 'class',
      theme: { extend: { fontFamily: { serif: ['"Cormorant Garamond"', 'serif'], sans: ['Inter', 'sans-serif'], handwritten: ['"Homemade Apple"', 'cursive'] } } }
    };
  }
})();
