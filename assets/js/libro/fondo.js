/* Armado de la ampliación de cada tema: qué esperar en el examen, explicación a fondo,
   reactivos modelo resueltos, trampas y lista de dominio. Todo es material original. */
(function () {
  'use strict';
  const EA = window.EA;
  const u = EA.universidad(new URLSearchParams(location.search).get('u') || '');
  // Los reactivos modelo se muestran con el mismo número de opciones que el examen de la guía.
  const OPCIONES = u ? u.variantes[0].bp.opciones : 4;
  const LETRAS = 'ABCDE';

  const semilla = (t) => Array.from(t).reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

  // [pregunta, [correcta, distractor1, distractor2, ...], por qué]
  function modelo([pregunta, opciones, porque], i) {
    const usadas = opciones.slice(0, Math.max(3, Math.min(OPCIONES, opciones.length)));
    const lugar = semilla(pregunta) % usadas.length;
    const orden = usadas.slice(1);
    orden.splice(lugar, 0, usadas[0]);
    return '<div class="ejemplo"><p><b>Reactivo modelo ' + (i + 1) + '.</b> ' + pregunta + '</p><p>' +
      orden.map((o, j) => LETRAS[j] + ') ' + o).join('<br>') +
      '</p><p><b>Respuesta: ' + LETRAS[lugar] + '.</b> ' + porque + '</p></div>';
  }

  const lista = (items) => '<ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul>';

  EA.fondo = (clave, d) => {
    const t = EA.teoria[clave];
    if (!t) return;
    const esperar = '<h3>Qué esperar en el examen real</h3><p>' + d.intro + '</p>' +
      '<table><thead><tr><th>Te van a pedir</th><th>Cómo resolverlo</th></tr></thead><tbody>' +
      d.tipos.map((f) => '<tr><td class="izq"><b>' + f[0] + '</b></td><td class="izq">' + f[1] + '</td></tr>').join('') +
      '</tbody></table>';
    t.html = esperar + '<h3>Lo básico</h3>' + t.html + d.fondo +
      '<h3>Reactivos modelo resueltos</h3><p class="nota">Son ejemplos originales para mostrar la forma de razonar; no son preguntas de ningún examen.</p>' +
      d.modelos.map(modelo).join('') +
      '<h3>Trampas que cuestan puntos</h3>' + lista(d.trampas) +
      '<h3>Antes de pasar de tema debes poder</h3>' + lista(d.dominar);
  };
})();
