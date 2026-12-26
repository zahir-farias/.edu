/* Todo lo que rodea al examen: proceso, secciones, día de aplicación, técnica y resultados.
   Texto original. Las reglas concretas salen de las guías oficiales cuando se indica. */
(function () {
  'use strict';
  const EA = window.EA;

  // ---------- Qué mide cada sección ----------
  // La primera expresión que coincide con el nombre de la sección es la que se usa.
  const SECCIONES = [
    [/reading/i, 'Lectura en inglés: textos breves con preguntas de idea principal, detalles, referentes (<i>it, they, those</i>) y vocabulario por contexto.', 'Lee primero las preguntas, localiza palabras clave y no traduzcas palabra por palabra.'],
    [/inglés/i, 'Comprensión y uso del inglés: tiempos verbales, preposiciones, conectores, vocabulario en contexto y lectura de textos cortos. En el EXANI-II el nivel de referencia es B1.', 'Repasa tiempos verbales y conectores; lee diez minutos diarios en inglés.'],
    [/comprensión lectora|competencia lectora|^lectura/i, 'Lo que puedes obtener de un texto: localizar datos, interpretar ideas y valorar intención, estructura o recursos. No exige conocer el tema de antemano.', 'Practica con textos de tres tipos: argumentativos, literarios y de la vida cotidiana (avisos, noticias, formatos).'],
    [/redacción|competencia escrita|comunicación escrita|estructura de la lengua|^español/i, 'Que elijas la opción mejor escrita: ortografía, acentuación, puntuación, concordancia, cohesión, orden de ideas y registro adecuado.', 'Haz una lista de tus errores frecuentes y repasa la regla de cada uno.'],
    [/habilidad verbal|razonamiento verbal/i, 'Vocabulario (sinónimos y antónimos), analogías, relaciones entre palabras y comprensión de fragmentos.', 'Aprende raíces y prefijos: permiten deducir palabras que no conoces.'],
    [/pensamiento matemático|matemátic/i, 'Aritmética, álgebra, geometría, datos y probabilidad aplicados a situaciones; según el examen, también trigonometría, geometría analítica y cálculo.', 'Domina primero proporciones, porcentajes, ecuaciones y áreas: aparecen en casi todo.'],
    [/razonamiento matemático|numéric/i, 'Sucesiones, planteamiento de problemas, proporciones, móviles, trabajo compartido y lógica.', 'Antes de calcular, escribe qué te piden y qué datos tienes.'],
    [/simbólico|abstracto/i, 'Patrones en figuras: rotaciones, series, matrices, conteo y la figura que no pertenece.', 'Revisa un rasgo a la vez: número de lados, giro, relleno y posición.'],
    [/habilidades blandas/i, 'Situaciones de estudio y trabajo en equipo donde eliges la acción más conveniente: comunicación, organización, decisiones, ética y manejo de conflictos.', 'Busca la opción que atiende la causa, respeta a las personas y se puede sostener.'],
    [/biología|salud|médic/i, 'La célula, metabolismo, genética, evolución, ecología, cuerpo humano y prevención de enfermedades.', 'Estudia con esquemas y explica cada proceso en voz alta.'],
    [/química/i, 'Materia, átomo, tabla periódica, enlaces, nomenclatura, reacciones, estequiometría, disoluciones y química orgánica.', 'Ten a mano una tabla periódica mientras estudias y practica conversiones de moles.'],
    [/física/i, 'Cinemática, leyes de Newton, energía, fluidos, calor, electricidad, ondas y óptica.', 'Dibuja el diagrama, anota unidades y escribe la fórmula antes de sustituir.'],
    [/historia|sociohistórico|contexto/i, 'Procesos de México y del mundo: causas, consecuencias, fechas clave y personajes. En diseño se suma historia del arte.', 'Arma una línea del tiempo y relaciona cada hecho con su causa y su efecto.'],
    [/literatura|lengua y literatura/i, 'Géneros, narrador, corrientes, métrica, figuras retóricas y autores con sus obras.', 'Haz fichas de autor, obra y corriente.'],
    [/geografía/i, 'Coordenadas, husos horarios, relieve, placas, climas, población y geografía de México.', 'Estudia siempre con un mapa enfrente.'],
    [/filosofía/i, 'Disciplinas filosóficas, autores, corrientes y lógica.', 'Relaciona cada autor con una idea y una frase.'],
    [/cívica|política/i, 'Estado mexicano, Constitución, derechos, participación y conceptos económicos básicos.', 'Repasa los artículos más citados: 1, 3, 4, 27, 123 y 130.'],
    [/módulo general/i, 'Contenidos generales de ciencias experimentales o ciencias sociales, según tu carrera.', 'Revisa en la convocatoria cuál te corresponde.'],
    [/módulo|área|carrera/i, 'Conocimientos disciplinares que pide la carrera que elegiste.', 'Confirma tus módulos en la convocatoria y dedícales tiempo extra.']
  ];

  EA.secciones = (u) => {
    const vistas = new Set();
    const filas = [];
    u.variantes.forEach((v) => v.bp.secciones.forEach((s) => {
      if (vistas.has(s.nombre)) return;
      vistas.add(s.nombre);
      const info = SECCIONES.find((x) => x[0].test(s.nombre));
      if (info) filas.push('<h3>' + s.nombre + '</h3><p><b>Qué evalúa:</b> ' + info[1] + '</p><p><b>Cómo prepararla:</b> ' + info[2] + '</p>');
    }));
    return '<p>Aquí tienes, una por una, las secciones que aparecen en tu examen.</p>' + filas.join('');
  };

  // ---------- Datos propios de cada institución ----------
  const exani = '<ul><li>Es un examen de Ceneval; solo se puede presentar a través de la institución que lo aplica.</li><li>Cada pregunta tiene tres opciones.</li><li>La guía 2025 señala 168 reactivos en 4 horas y media: 90 transversales, dos módulos de 24 y 30 de inglés diagnóstico. Además se incluyen reactivos piloto y de control que no califican y que no se distinguen de los demás: contéstalos todos.</li><li>El módulo de Premedicina tiene 48 reactivos y sustituye a los dos módulos.</li><li>Solo se permite calculadora básica; nada de otros dispositivos ni materiales de apoyo.</li><li>Puede aplicarse impreso, en línea o desde casa; lo decide la institución.</li></ul>';

  const INFO = {
    uv: '<ul><li>La Universidad Veracruzana aplica el EXANI-II. La guía de 2024 indica 120 reactivos en 3 horas: comprensión lectora (30), redacción indirecta (30), pensamiento matemático (30) e inglés (30), más dos reactivos de control.</li><li>El inglés es diagnóstico.</li><li>Cada pregunta tiene tres opciones.</li><li>La guía permite únicamente una calculadora simple.</li><li>Como la estructura puede cambiar en cada convocatoria, confírmala en el portal de escolares de la UV.</li></ul>',
    unam: '<ul><li>El examen tiene 120 reactivos de opción múltiple.</li><li>La distribución por materia cambia según las cuatro áreas: Físico-Matemáticas e Ingenierías; Biológicas, Químicas y de la Salud; Ciencias Sociales; Humanidades y Artes.</li><li>Los aciertos necesarios dependen de la carrera, el plantel, la modalidad y de cómo les vaya a los demás aspirantes. Las cifras de años anteriores sirven de referencia, no de garantía.</li><li>Revisa en la convocatoria el material permitido y la modalidad.</li></ul>',
    ipn: '<ul><li>El examen de nivel superior es propio del IPN y distinto del de nivel medio superior.</li><li>Se organiza en tres ramas: Ingeniería y Ciencias Físico Matemáticas, Ciencias Médico Biológicas y Ciencias Sociales y Administrativas. El peso de cada materia cambia según la rama.</li><li>El temario oficial agrupa los contenidos en matemáticas, comunicación, inglés, historia y entorno socioeconómico, biología, química y física.</li><li>El lugar en la carrera depende del puntaje y de la demanda: elige tus opciones con cuidado.</li></ul>',
    uam: '<ul><li>La guía oficial indica 120 preguntas, en 3 horas, con cinco opciones y una sola correcta.</li><li>Tiene dos partes: aptitudes (razonamiento verbal y matemático) y conocimientos específicos de la división.</li><li>Material permitido según la guía: lápices del 2 o 2½, sacapuntas, goma suave y bolígrafo negro o azul. <b>No se permiten calculadoras</b>, equipos electrónicos ni juegos de geometría.</li><li>Lleva tu comprobante de registro con fotografía; allí se indican lugar, día y hora.</li><li>Verifica que nombre y folio de la hoja de respuestas sean los tuyos y llena el círculo por completo, sin enmendaduras ni dobleces.</li><li>Copiar o alterar el orden es causa de suspensión.</li></ul>',
    buap: '<ul><li>A partir de 2026 la BUAP usa el EXANI-II-EPIU, con una sección de habilidades blandas y toma de decisiones además de las áreas habituales, dos módulos e inglés.</li><li>Las cifras que usamos (190 reactivos en 5 horas) vienen de fuentes no oficiales: confírmalas en la convocatoria.</li><li>Medicina tiene un proceso y un instrumento distintos.</li><li>Ten presente la sede, el horario y las reglas que aparezcan en tu pase.</li></ul>',
    udg: '<ul><li>La UdeG usa la Prueba de Aptitud Académica (PAA) de College Board.</li><li>Mide lectura, redacción y matemáticas; el inglés sirve de diagnóstico.</li><li>El ingreso combina el resultado de la prueba con tu promedio de bachillerato; revisa la ponderación vigente.</li><li>Cada centro universitario y carrera tiene su propio puntaje mínimo, que cambia cada ciclo.</li></ul>',
    chapingo: '<ul><li>La Universidad Autónoma Chapingo aplica su propio concurso de selección, para preparatoria, propedéutico y licenciatura.</li><li>Los reportes del examen 2025 mencionan 130 preguntas en 3 horas, con habilidades numéricas y verbales como las partes de más peso.</li><li>Revisa en la convocatoria el nivel al que concursas, la sede, los requisitos socioeconómicos y el material permitido.</li></ul>',
    upn: '<ul><li>La Universidad Pedagógica Nacional aplica su propio instrumento de ingreso y cada unidad puede publicar su convocatoria.</li><li>No encontramos una publicación oficial con el número de reactivos; usamos 120 como referencia.</li><li>Además del examen suele haber registro en línea y entrega de documentos en la unidad elegida.</li></ul>',
    tecnm: '<ul><li>Cada instituto tecnológico publica su convocatoria y su guía.</li><li>Muchos usan el EVALUATEC, con una parte general y otra de la carrera; las guías 2026 consultadas van de 100 a 120 reactivos.</li><li>Otros aplican el EXANI-II de Ceneval.</li><li>Algunos agregan curso propedéutico después del examen.</li></ul>',
    uanl: '<ul><li>La UANL realiza su concurso de ingreso con el EXANI-II; cada facultad define sus módulos.</li><li>Algunas facultades piden además el examen de competencia en inglés EXCI.</li></ul>' + exani,
    uaemex: '<ul><li>La UAEMéx aplica el EXANI-II. Revisa los módulos de tu licenciatura en la convocatoria.</li></ul>' + exani,
    uaeh: '<ul><li>La UAEH aplica el EXANI-II con módulos según la carrera. Algunos programas tienen requisitos adicionales.</li></ul>' + exani,
    normales: '<ul><li>Cada estado publica la convocatoria de sus Escuelas Normales y cada escuela elige los módulos.</li><li>Puede haber requisitos adicionales, como examen médico, entrevista o evaluación vocacional.</li></ul>' + exani,
    exani: exani
  };
  EA.infoU = (u) => INFO[u.id] || '';

  // ---------- Capítulos comunes ----------
  EA.guiaComun = (u, porReactivo, maxTotal) => {
    const usaExani = !!u.modulos || u.id === 'uv' || u.id === 'buap';
    const calculadora = u.id === 'uam' ? 'No lleves calculadora: la guía de la UAM no la permite.'
      : usaExani ? 'Calculadora básica, solo si tu convocatoria lo confirma (la guía de Ceneval la permite).'
        : 'No des por hecho que puedes usar calculadora: revisa la convocatoria y practica sin ella.';
    return [
      { id: 'proceso', titulo: 'Tu proceso de admisión paso a paso', html: `
<p>El examen es solo una parte. Muchos aspirantes pierden su lugar por un trámite fuera de fecha. Este es el recorrido habitual; el orden y los requisitos exactos están en la convocatoria.</p>
<h3>1. Elige carrera, campus y opciones</h3>
<p>Compara el plan de estudios, la modalidad (escolarizada, mixta o a distancia), la distancia a tu casa, los costos y cuántos aspirantes compiten por cada lugar. Revisa si la carrera pide requisitos extra: examen de aptitud, entrevista, examen médico o portafolio.</p>
<h3>2. Lee la convocatoria completa</h3>
<p>Anota en un calendario: registro, pago, envío de documentos, emisión del pase, examen, resultados e inscripción. Guarda el PDF; es el documento que manda.</p>
<h3>3. Regístrate en el portal oficial</h3>
<p>Usa un correo personal que revises a diario. Escribe tu nombre igual que en tu CURP. Guarda tu folio y tu contraseña en un lugar seguro y no los compartas.</p>
<h3>4. Paga la ficha</h3>
<p>Paga solo con la referencia que genere el portal oficial y conserva el comprobante. Ninguna persona puede «apartarte un lugar» a cambio de dinero.</p>
<h3>5. Reúne tus documentos</h3>
<table><thead><tr><th>Suelen pedir</th><th>Consejo</th></tr></thead><tbody>
<tr><td>CURP</td><td class="izq">Descárgala reciente y revisa que los datos coincidan.</td></tr>
<tr><td>Acta de nacimiento</td><td class="izq">Ten una copia legible y el archivo digital.</td></tr>
<tr><td>Certificado o constancia de bachillerato</td><td class="izq">Si aún estudias, pide la constancia con tiempo.</td></tr>
<tr><td>Fotografía</td><td class="izq">Respeta tamaño, fondo y formato; una foto incorrecta puede rechazar el registro.</td></tr>
<tr><td>Identificación oficial</td><td class="izq">Credencial de elector, pasaporte o la que indique la convocatoria.</td></tr>
</tbody></table>
<h3>6. Contesta los cuestionarios previos</h3>
<p>Algunas instituciones piden un cuestionario de contexto sobre tu entorno escolar y familiar. El de Ceneval toma cerca de 30 minutos, se responde en línea y no influye en tu calificación.</p>
<h3>7. Descarga e imprime tu pase</h3>
<p>Revisa sede, edificio, aula, fecha y hora. Si tu examen es en línea, instala el navegador o programa indicado y haz la prueba técnica el día señalado.</p>
<div class="clave"><b>Cuidado con los fraudes.</b> No existen «el examen filtrado» ni las respuestas garantizadas. Comprarlos puede costarte dinero, tus datos personales y la anulación del proceso.</div>` },
      { id: 'secciones', titulo: 'Tu examen a detalle', html: '<h3>Lo propio de ' + EA.esc(u.sigla) + '</h3>' + INFO[u.id] + '<h3>Sección por sección</h3>' + EA.secciones(u) },
      { id: 'dia', titulo: 'El día del examen', html: `
<h3>La semana anterior</h3>
<ul>
<li>Haz tu último simulacro completo cuatro o cinco días antes, a la misma hora del examen real.</li>
<li>Ubica la sede y calcula el trayecto con tráfico. Ten un plan B de transporte.</li>
<li>Deja de estudiar temas nuevos; repasa fórmulas, fechas y tu cuaderno de errores.</li>
</ul>
<h3>La noche anterior</h3>
<ul>
<li>Prepara identificación, pase de ingreso impreso, lápices, goma, sacapuntas y bolígrafo.</li>
<li>${calculadora}</li>
<li>Cena ligero y duerme de siete a nueve horas. Una desvelada quita más puntos que los que da un repaso de último minuto.</li>
</ul>
<h3>Al llegar</h3>
<ul>
<li>Llega al menos 45 minutos antes; suele haber filas y ya no se permite entrar tarde.</li>
<li>Apaga y guarda el teléfono según te indiquen. Ve al baño antes de entrar.</li>
<li>Escucha las instrucciones completas y pregunta antes de empezar, no después.</li>
</ul>
<h3>Si es en papel</h3>
<ul>
<li>Verifica que tu nombre y folio estén bien.</li>
<li>Llena el óvalo por completo. Si borras, hazlo sin romper la hoja.</li>
<li>Cada cinco o diez preguntas confirma que el número de la hoja coincida con el del cuadernillo, sobre todo si saltaste alguna.</li>
</ul>
<h3>Si es en línea o desde casa</h3>
<ul>
<li>Usa una computadora cargada y conectada, con cámara y micrófono si los piden.</li>
<li>Cuarto silencioso, iluminado y sin otras personas; escritorio despejado.</li>
<li>Cierra otras aplicaciones. No salgas del encuadre ni hables: puede tomarse como falta.</li>
<li>Ten a la mano el número de soporte por si se cae la conexión.</li>
</ul>` },
      { id: 'estrategias', titulo: 'Técnicas para responder', html: `
<h3>Administra tu tiempo</h3>
<p>Con ${maxTotal} reactivos tienes en promedio <b>${porReactivo} segundos por reactivo</b>. No todos pesan igual en esfuerzo: los de memoria salen en segundos y te regalan tiempo para los de cálculo y lectura.</p>
<table><thead><tr><th>Momento</th><th>Qué revisar</th></tr></thead><tbody>
<tr><td>Un tercio del tiempo</td><td class="izq">Debes llevar al menos un tercio de las preguntas.</td></tr>
<tr><td>Dos tercios</td><td class="izq">Deja las muy difíciles marcadas y asegura las que sí sabes.</td></tr>
<tr><td>Últimos 15 minutos</td><td class="izq">Responde lo pendiente y revisa la hoja.</td></tr>
</tbody></table>
<h3>Tres vueltas</h3>
<ol>
<li>Contesta todo lo que sabes sin detenerte.</li>
<li>Resuelve lo que requiere cálculo o releer.</li>
<li>Dedica el resto a lo marcado.</li>
</ol>
<h3>Cuando dudas</h3>
<ul>
<li>Intenta responder antes de mirar las opciones.</li>
<li>Elimina las opciones absurdas, las de otra unidad y las que dicen «siempre» o «nunca» sin razón.</li>
<li>En matemáticas, sustituye las opciones en la ecuación o estima el orden de magnitud.</li>
<li>Si la convocatoria no penaliza los errores, no dejes nada en blanco. Si sí penaliza, adivina solo cuando hayas descartado opciones.</li>
<li>Cambia una respuesta solo si encontraste un error concreto.</li>
</ul>
<h3>Palabras que cambian todo</h3>
<p>Subraya <b>NO, EXCEPTO, INCORRECTA, siempre, principalmente, primero, mayor, menor</b>. Muchos errores son de lectura, no de conocimiento.</p>` },
      { id: 'estudio', titulo: 'Cómo estudiar para que se te quede', html: `
<h3>Recuerdo activo</h3>
<p>Releer da sensación de dominio, pero se olvida pronto. Cierra el libro y escribe o explica lo que recuerdas; después compara. Las prácticas de cada capítulo sirven para eso.</p>
<h3>Repaso espaciado</h3>
<p>Repasa un tema al día siguiente, a los tres días, a la semana y a las dos semanas. Cada repaso es más corto que el anterior.</p>
<h3>Mezcla temas</h3>
<p>Alterna materias en una misma tarde. Cuesta más, pero así aprendes a reconocer qué método pide cada pregunta, que es lo que ocurre en el examen.</p>
<h3>Cuaderno de errores</h3>
<table><thead><tr><th>Pregunta</th><th>Por qué fallé</th><th>Qué haré</th></tr></thead><tbody>
<tr><td class="izq">Porcentaje con dos descuentos</td><td class="izq">Sumé los porcentajes</td><td class="izq">Multiplicar los factores</td></tr>
<tr><td class="izq">Idea principal</td><td class="izq">Elegí un detalle</td><td class="izq">Resumir el párrafo antes de ver opciones</td></tr>
</tbody></table>
<h3>Bloques de concentración</h3>
<p>Estudia 25 a 40 minutos sin teléfono y descansa 5. Cada cuatro bloques toma un descanso largo. Es mejor una hora diaria que siete horas un domingo.</p>` },
      { id: 'bienestar', titulo: 'Nervios, sueño y cuerpo', html: `
<p>Sentir nervios es normal y ayuda a concentrarte. El problema aparece cuando no te dejan pensar.</p>
<h3>Respiración para el salón</h3>
<p>Inhala contando 4, sostén 2 y exhala contando 6. Repite cinco veces. La exhalación larga baja la activación.</p>
<h3>Si te bloqueas</h3>
<ul>
<li>Suelta el lápiz, respira y estira los hombros.</li>
<li>Salta a una pregunta fácil para recuperar ritmo.</li>
<li>Cambia «voy a reprobar» por «voy pregunta por pregunta».</li>
</ul>
<h3>Cuida la base</h3>
<ul>
<li>Sueño regular: la memoria se consolida al dormir.</li>
<li>Agua y comidas completas; evita estrenar bebidas energéticas el día del examen.</li>
<li>Actividad física de 20 a 30 minutos la mayoría de los días.</li>
</ul>
<p>Si la ansiedad te impide dormir o comer durante semanas, habla con un adulto de confianza o con un profesional de salud. Pedir ayuda también es prepararse.</p>` },
      { id: 'despues', titulo: 'Resultados y qué sigue', html: `
<p>Cada institución decide cómo y cuándo publica resultados. Consúltalos solo en sus canales oficiales con tu folio.</p>
<h3>Si te aceptan</h3>
<ul>
<li>Revisa de inmediato fechas de inscripción, pagos, examen médico y documentos originales.</li>
<li>Busca becas y apoyos de transporte.</li>
<li>No faltes al curso de inducción o propedéutico.</li>
</ul>
<h3>Si no quedaste</h3>
<ul>
<li>No define tu capacidad: hay carreras con muchos más aspirantes que lugares.</li>
<li>Pregunta por segunda vuelta, lista de espera o lugares disponibles.</li>
<li>Considera otra institución pública, un campus distinto o la educación abierta y a distancia.</li>
<li>Guarda tu diagnóstico: qué secciones te costaron y cómo cambiarás el plan.</li>
</ul>` }
    ];
  };
})();
