/* Capítulo «Qué esperar del examen real»: lo que cambia respecto al simulador, por institución. */
(function () {
  'use strict';
  const EA = window.EA;

  const lista = (items) => '<ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul>';

  const EXANI = [
    'Cada pregunta tiene tres opciones. Descartar una sola te deja a un volado.',
    'Las áreas transversales (lectura, redacción y matemáticas) las presentan todos; los módulos dependen de la carrera. Estudiar el módulo equivocado es un error caro: confírmalo en tu ficha.',
    'Puede haber reactivos piloto que no califican y no se distinguen: trata todos como si contaran.',
    'El temario divide la lectura en textos de estudio, literarios y de participación social. Practica los tres, no solo artículos.',
    'En matemáticas predominan los planteamientos: porcentajes, ecuaciones, gráficas, áreas, estadística y probabilidad antes que demostraciones.'
  ];

  const PROPIO = {
    uv: [
      'La guía de 2024 indica tres secciones que cuentan, de 30 preguntas cada una, más inglés diagnóstico y sin módulos. No inviertas semanas en física o química si tu convocatoria no las pide.',
      'Con solo 90 reactivos que cuentan, cada acierto pesa mucho: la ortografía y los porcentajes son puntos accesibles.',
      'Cada pregunta tiene tres opciones y la guía permite calculadora simple.'
    ],
    unam: [
      'Lo que presentas depende del área de tu carrera: matemáticas y español son siempre los bloques más grandes, pero el resto cambia de peso. Estudia con la distribución de <b>tu</b> área.',
      'No hay secciones que puedas abandonar: las materias con 10 preguntas suman en conjunto más de la mitad del examen.',
      'El examen muestra de la guía oficial 2025 (área 4) incluye la tabla periódica: practica usándola, no memorizando masas.',
      'El puntaje de corte cambia cada concurso según la demanda de la carrera. Apunta más alto que el último corte publicado.'
    ],
    ipn: [
      'El temario oficial cambia la física según la rama: la de ingenierías es la más extensa (fluidos, termodinámica, electromagnetismo, ondas); la de médico biológicas agrega óptica y fluidos con enfoque propio; la de sociales y administrativas es la más básica.',
      'Matemáticas llega hasta cálculo diferencial e integral y probabilidad condicional: no basta con álgebra.',
      'El temario incluye inglés de temas cotidianos y un bloque de historia y entorno socioeconómico de México.',
      'El reparto de reactivos por materia que usamos es estimado: el IPN publica temas, no ese detalle.'
    ],
    uam: [
      'Cinco opciones por pregunta: adivinar rinde poco y descartar es indispensable.',
      'No se permite calculadora. Practica operaciones, fracciones y raíces a mano.',
      'Tiene una parte de aptitudes (razonamiento verbal y matemático) y otra de conocimientos de la división que elegiste.',
      'El reparto entre secciones que usamos es aproximado.'
    ],
    buap: [
      'Se reporta una sección de habilidades blandas y toma de decisiones con situaciones, no con teoría para memorizar.',
      'Es un examen largo: ensaya al menos dos veces una sesión completa para medir tu resistencia.',
      'La cantidad de reactivos y el tiempo vienen de fuentes no oficiales. Medicina usa otra versión.'
    ],
    udg: [
      'La PAA mide aptitudes (leer, redactar y razonar con matemáticas) más que datos de historia o ciencias.',
      'Suele aplicarse por bloques con su propio tiempo: si un bloque termina, no se regresa. Reparte el tiempo dentro de cada uno.',
      'Tu promedio de bachillerato también cuenta en el ingreso.'
    ],
    chapingo: [
      'Según los reportes consultados, las habilidades numéricas y verbales son lo de más peso: empieza por ahí.',
      'Incluye además conocimientos de ciencias, historia, lengua y geografía: repasa lo básico de cada una.',
      'Confirma sede, nivel al que concursas y requisitos en la convocatoria.'
    ],
    upn: [
      'Es un instrumento propio y no hay publicación oficial de su estructura que hayamos encontrado: toma los números del simulador como referencia.',
      'Dado su perfil educativo, practica sobre todo lectura, redacción y temas sociales e históricos.',
      'Lee tu convocatoria: puede pedir documentos o etapas además del examen.'
    ],
    tecnm: [
      'Cada plantel decide: puede aplicar EVALUATEC, EXANI-II u otro. Pregunta cuál antes de estudiar.',
      'La parte de la carrera cambia según el programa (ingeniería, administración o biológicas).',
      'Las cifras de reactivos varían entre institutos.'
    ],
    uanl: EXANI.concat('Algunas facultades de la UANL piden además el examen de inglés EXCI.'),
    uaemex: EXANI,
    uaeh: EXANI,
    normales: EXANI.concat('Además del examen puede haber evaluación médica, entrevista o examen vocacional según la escuela.'),
    exani: EXANI
  };

  const FORMATOS = [
    ['Pregunta directa', '«¿Cuál es el resultado de…?»', 'Contesta mentalmente antes de ver las opciones.'],
    ['Completar', '«Estudió mucho; ______, reprobó»', 'Lee la oración completa con cada opción.'],
    ['Ordenar', '«Ordena las etapas: 1, 2, 3, 4»', 'Ubica la primera y la última; eso descarta casi todo.'],
    ['Relacionar columnas', '«1a, 2c, 3b»', 'Empieza por la pareja segura y elimina opciones.'],
    ['Elegir varios elementos', '«¿Cuáles son mamíferos? 1, 3 y 4»', 'Basta un elemento que sepas falso para descartar.'],
    ['Basada en texto o gráfica', 'Varias preguntas sobre el mismo material', 'Lee una vez con cuidado y regresa a la línea o dato.']
  ];

  EA.esperar = (u) => {
    const bp = u.variantes[0].bp;
    const total = bp.secciones.reduce((a, s) => a + s.n, 0);
    const segundos = Math.round((u.minutos * 60) / total);
    const marca = (f) => '<tr><td>' + Math.round(u.minutos * f) + ' min</td><td>' + Math.round(total * f) + '</td></tr>';
    return '<p>El simulador te entrena en temas y tiempo, pero <b>no reproduce el examen real</b>: las preguntas reales son otras, se aplican una sola vez y bajo vigilancia. Aquí está lo que conviene tener en la cabeza para ' + u.sigla + '.</p>' +
      '<h3>Lo particular de tu examen</h3>' + lista(PROPIO[u.id] || []) +
      '<h3>Tu ritmo</h3><p>Con la estructura que usamos (' + total + ' reactivos en ' + u.minutos + ' minutos) dispones de unos <b>' + segundos + ' segundos por pregunta</b>. Las de lectura y los problemas largos toman más, así que las de dato directo deben tomar menos. Puntos de control:</p>' +
      '<table><thead><tr><th>Al minuto</th><th>Deberías ir en la pregunta</th></tr></thead><tbody>' + [0.25, 0.5, 0.75].map(marca).join('') + '</tbody></table>' +
      '<p class="nota">Si tu examen se divide en bloques con tiempo propio, aplica el mismo cálculo dentro de cada bloque.</p>' +
      '<h3>Formas en que te pueden preguntar</h3><p>Son formatos comunes en exámenes de opción múltiple; no todos aparecen en todos.</p>' +
      '<table><thead><tr><th>Formato</th><th>Se ve así</th><th>Cómo atacarlo</th></tr></thead><tbody>' +
      FORMATOS.map((f) => '<tr><td class="izq"><b>' + f[0] + '</b></td><td class="izq">' + f[1] + '</td><td class="izq">' + f[2] + '</td></tr>').join('') + '</tbody></table>' +
      '<h3>En qué se distingue del simulador</h3>' + lista([
        'No habrá explicación ni puedes repetirlo: llega habiendo hecho simulacros completos sin pausas.',
        'Los distractores reales suelen estar construidos con tus errores probables (olvidar un paso, leer «excepto»). Comprueba antes de marcar.',
        'El porcentaje de aciertos del simulador no es tu puntaje oficial ni predice si quedas: cada institución calcula y compara a su manera.',
        'Revisa en la convocatoria si los errores restan puntos. Si no restan, no dejes ninguna en blanco.',
        'Desconfía de quien venda «el examen de este año»: usarlo puede anular tu aplicación.'
      ]) +
      '<p><b>' + EA.CONFIANZA[u.confianza] + '.</b> Verifica cualquier dato en la convocatoria vigente.</p>';
  };
})();
