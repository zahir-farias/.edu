/* Listas de temas resumidas a partir de los temarios publicados por cada institución. */
(function () {
  'use strict';
  const EA = window.EA;
  const bloque = (t, items) => '<h3>' + t + '</h3><ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul>';

  const ipn = '<p>Resumen del temario de estudio para el ingreso al nivel superior del IPN. Revisa la versión vigente en la convocatoria.</p>' +
    bloque('Matemáticas', ['Pensamiento matemático: sucesiones, geometría espacial, medición, análisis de datos y resolución de problemas.', 'Álgebra: números reales, expresiones algebraicas, ecuaciones lineales, sistemas y cuadráticas.', 'Geometría y trigonometría: exponenciales y logaritmos, geometría euclidiana, funciones e identidades trigonométricas.', 'Geometría analítica: recta, cónicas y coordenadas polares.', 'Cálculo diferencial e integral: límites, derivadas, máximos y mínimos, integrales y métodos de integración.', 'Probabilidad y estadística: conteo, probabilidad condicional, Bayes y estadística descriptiva.']) +
    bloque('Comunicación', ['Competencia lectora: textos informativos, literarios y periodísticos.', 'Competencia escrita: concordancia, coherencia, cohesión, semántica, ortografía, redacción y formato APA.']) +
    bloque('Inglés', ['Vida diaria, pasatiempos, vacaciones, compras, trabajo, cine y noticias.']) +
    bloque('Historia y entorno socioeconómico de México', ['De Mesoamérica al neoliberalismo.', 'Modos de producción, procesos mundiales desde 1929, categorías y modelos económicos, globalización, Estado y ciudadanía.']) +
    bloque('Biología', ['Biología básica, celular y humana; reproducción, genética, evolución y medio ambiente.']) +
    bloque('Química', ['Materia, estructura atómica, tabla periódica, enlaces, nomenclatura, reacciones y balanceo.', 'Estequiometría, química orgánica, gases, disoluciones, electroquímica, termoquímica, equilibrio, ácidos y bases.']) +
    bloque('Física', ['El temario cambia según la rama (ICFM, CMB o CSA): mecánica, fluidos, termodinámica, electricidad y magnetismo, ondas y óptica.']);

  const chapingo = '<p>Temas señalados en la lista de estudio disponible para la UACh. No es exhaustiva.</p>' +
    bloque('Matemáticas y habilidad numérica', ['Teorema de Pitágoras, ecuaciones cuadráticas, operaciones inversas y factorización.', 'Sistemas 2×2 y 3×3 (sustitución, igualación, suma y resta).', 'MCM y MCD, planteamiento de ecuaciones, leyes de exponentes, fracciones y decimales.', 'Geometría plana, porcentajes, plano cartesiano, ángulos y series numéricas.']) +
    bloque('Biología', ['Fotosíntesis, respiración aerobia y anaerobia, origen de las especies y darwinismo, ADN y ARN.']) +
    bloque('Historia', ['Cardenismo, Plan de Ayala, Primera Guerra Mundial, reforma agraria y artículos 27 y 123.']) +
    bloque('Geografía', ['Placas tectónicas y términos geográficos básicos.']);

  const exani = '<p>Resumen del temario de las áreas transversales del EXANI-II publicado por Ceneval.</p>' +
    bloque('Comprensión lectora', ['Textos argumentativos y académicos, cuento y poema, noticia y documento administrativo.', 'Se pide localizar información, interpretar y evaluar la forma y el contenido.']) +
    bloque('Redacción indirecta', ['Registro y género textual; redacción en situaciones de estudio y participación social.', 'Concordancia, cohesión, puntuación, acentuación y ortografía.']) +
    bloque('Pensamiento matemático', ['Sentido numérico: inecuaciones, expresiones algebraicas, razones trigonométricas, área, media y desviación estándar.', 'Proporciones, gráficas lineales, simetría, frecuencias y probabilidad clásica.', 'Exponentes, porcentajes, unidades y espacio muestral.', 'Funciones cuadráticas, relaciones trigonométricas, polinomios, sistemas de ecuaciones y medidas de posición.']);

  const tecnm = '<p>El EVALUATEC lo arma cada instituto. Estas son las áreas que aparecen en las guías 2026 que consultamos; revisa la de tu plantel.</p>' +
    bloque('Conocimientos generales', ['Comprensión lectora y estructura de la lengua: ideas principales, inferencias, ortografía, gramática y vocabulario.', 'Matemáticas: aritmética, álgebra, geometría, trigonometría, geometría analítica y, en ingenierías, cálculo.', 'Razonamiento matemático: series, proporciones, probabilidad y problemas.']) +
    bloque('Conocimientos de la carrera', ['Ingenierías: física, química y cálculo.', 'Económico-administrativas: administración, economía y matemáticas financieras.', 'Biológicas y de alimentos: biología y química.']) +
    '<p>Algunos institutos agregan inglés o aplican el EXANI-II en su lugar.</p>';

  EA.temarios = { ipn, chapingo, exani, tecnm };
  ['uanl', 'uaemex', 'uaeh', 'normales'].forEach((id) => { EA.temarios[id] = exani; });
})();
