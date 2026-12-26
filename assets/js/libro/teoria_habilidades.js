/* Capítulos de habilidades verbales, razonamiento e inglés. Texto original de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;
  EA.teoria = EA.teoria || {};
  const T = (clave, titulo, html) => { EA.teoria[clave] = { titulo, html }; };
  const F = EA.fig;

  T('lectura', 'Comprensión lectora', `
<p>No se evalúa cuánto sabes del tema, sino lo que puedes obtener del texto. Toda respuesta correcta se puede señalar en la lectura o deducir de ella sin añadir ideas propias.</p>
<h3>Los tres niveles de pregunta</h3>
<table><thead><tr><th>Nivel</th><th>Qué pide</th><th>Cómo reconocerlo</th></tr></thead><tbody>
<tr><td>Localizar</td><td>Un dato que está escrito</td><td>«Según el texto…», «¿Qué…?»</td></tr>
<tr><td>Interpretar</td><td>Idea principal, inferencias, significado en contexto</td><td>«Se infiere que…», «En el texto, la palabra… significa»</td></tr>
<tr><td>Evaluar</td><td>Intención, tono, estructura, función de un recurso</td><td>«El propósito del autor es…», «El ejemplo sirve para…»</td></tr>
</tbody></table>
<h3>Método en cuatro pasos</h3>
<ol>
<li><b>Mira el título y las preguntas</b> (sin las opciones) para saber qué buscar.</li>
<li><b>Lee completo una vez.</b> Al final de cada párrafo resume en cinco palabras qué dice.</li>
<li><b>Vuelve al texto</b> para cada pregunta; no respondas de memoria.</li>
<li><b>Descarta</b> opciones que exageran («siempre», «nunca»), que son verdaderas pero el texto no dice, o que invierten causa y efecto.</li>
</ol>
<h3>Tipos de texto</h3>
<ul>
<li><b>Expositivo:</b> informa y explica (definiciones, causas, ejemplos).</li>
<li><b>Argumentativo:</b> defiende una tesis con razones; suele tener contraargumentos.</li>
<li><b>Narrativo:</b> relata hechos con narrador, personajes, tiempo y lugar.</li>
<li><b>Lírico:</b> expresa emociones mediante imágenes y ritmo.</li>
<li><b>Periodístico:</b> la noticia responde qué, quién, cómo, cuándo, dónde y por qué; el artículo de opinión valora.</li>
<li><b>Administrativo:</b> solicitudes, cartas poder, convocatorias; importan requisitos, fechas y responsables.</li>
</ul>
<div class="clave"><b>Idea principal:</b> es la que no puedes quitar sin que el texto pierda sentido; las demás la explican o ejemplifican.</div>`);

  T('redaccion', 'Redacción indirecta, gramática y ortografía', `
<p>«Redacción indirecta» significa que no escribes: eliges la opción mejor escrita, el orden correcto o el conector adecuado.</p>
<h3>Acentuación</h3>
<table><thead><tr><th>Tipo</th><th>Sílaba tónica</th><th>Lleva tilde cuando…</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Aguda</td><td>Última</td><td>termina en n, s o vocal</td><td>canción, café</td></tr>
<tr><td>Grave</td><td>Penúltima</td><td>NO termina en n, s o vocal</td><td>árbol, lápiz</td></tr>
<tr><td>Esdrújula</td><td>Antepenúltima</td><td>siempre</td><td>brújula</td></tr>
<tr><td>Sobresdrújula</td><td>Anterior a la antepenúltima</td><td>siempre</td><td>entrégamelo</td></tr>
</tbody></table>
<p><b>Tilde diacrítica:</b> él/el, tú/tu, mí/mi, sí/si, sé/se, dé/de, té/te, más/mas.</p>
<h3>Los cuatro «porqués»</h3>
<ul>
<li><b>por qué</b>: pregunta («¿Por qué llegaste tarde?», «No sé por qué»).</li>
<li><b>porque</b>: responde o explica causa.</li>
<li><b>porqué</b>: sustantivo, «el motivo» («el porqué de todo»).</li>
<li><b>por que</b>: preposición + que («la razón por que vino» = por la que).</li>
</ul>
<h3>Puntuación esencial</h3>
<ul>
<li>No pongas coma entre sujeto y verbo.</li>
<li>Coma en vocativos («Ana, ven»), enumeraciones, incisos y después de conectores («sin embargo, …»).</li>
<li>Punto y coma para separar enumeraciones que ya llevan comas u oraciones muy relacionadas.</li>
<li>Dos puntos antes de una enumeración anunciada, una cita textual o una conclusión.</li>
</ul>
<h3>Concordancia</h3>
<p>El verbo concuerda con el núcleo del sujeto: «El <u>grupo</u> de alumnos <u>llegó</u>». «Haber» impersonal va en singular: «hubo problemas», «habrá exámenes».</p>
<h3>Conectores</h3>
<table><thead><tr><th>Relación</th><th>Conectores</th></tr></thead><tbody>
<tr><td>Causa</td><td>porque, puesto que, ya que, debido a</td></tr>
<tr><td>Consecuencia</td><td>por lo tanto, por consiguiente, así que</td></tr>
<tr><td>Oposición</td><td>pero, sin embargo, no obstante, en cambio</td></tr>
<tr><td>Concesión</td><td>aunque, a pesar de que</td></tr>
<tr><td>Condición</td><td>si, siempre que, a menos que</td></tr>
<tr><td>Adición</td><td>además, asimismo, también</td></tr>
<tr><td>Orden</td><td>primero, después, finalmente</td></tr>
</tbody></table>
<h3>Vicios del lenguaje</h3>
<ul>
<li><b>Dequeísmo:</b> «Pienso <s>de</s> que…». <b>Queísmo:</b> «Me alegro <b>de</b> que…».</li>
<li><b>Pleonasmo:</b> «subir arriba», «volver a repetir».</li>
<li><b>Gerundio mal usado:</b> «una caja conteniendo libros» → «una caja que contiene libros».</li>
<li><b>Anfibología (ambigüedad):</b> «Juan vio a Pedro en su casa» (¿de quién?).</li>
<li><b>Cacofonía y muletillas.</b></li>
</ul>
<div class="clave"><b>Para ordenar un párrafo:</b> busca la oración que no depende de otra (presenta el tema) y sigue las pistas: pronombres, «además», «por eso», «finalmente».</div>
<h3>Investigación documental</h3>
<p>Ficha APA básica de libro: Apellido, N. (año). <i>Título</i>. Editorial. Las fuentes <b>primarias</b> son testimonios directos; las <b>secundarias</b> analizan las primarias.</p>`);

  T('vocabulario', 'Semántica, vocabulario y analogías', `
<h3>Relaciones entre palabras</h3>
<table><thead><tr><th>Relación</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Sinonimia</td><td>significado parecido</td><td>efímero – pasajero</td></tr>
<tr><td>Antonimia</td><td>significado opuesto</td><td>escaso – abundante</td></tr>
<tr><td>Homofonía</td><td>suenan igual, se escriben distinto</td><td>vaya – valla – baya</td></tr>
<tr><td>Paronimia</td><td>se parecen</td><td>actitud – aptitud</td></tr>
<tr><td>Hiperonimia</td><td>una palabra incluye a otras</td><td>flor → rosa</td></tr>
</tbody></table>
<h3>Raíces y prefijos que más aparecen</h3>
<table><thead><tr><th>Elemento</th><th>Significado</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>bio</td><td>vida</td><td>biología</td></tr><tr><td>geo</td><td>tierra</td><td>geografía</td></tr>
<tr><td>hidro</td><td>agua</td><td>hidráulica</td></tr><tr><td>crono</td><td>tiempo</td><td>cronómetro</td></tr>
<tr><td>anti-</td><td>contra</td><td>antídoto</td></tr><tr><td>sub-</td><td>debajo</td><td>subterráneo</td></tr>
<tr><td>poli-</td><td>muchos</td><td>polígono</td></tr><tr><td>a-, an-</td><td>sin</td><td>anónimo</td></tr>
<tr><td>-logía</td><td>estudio</td><td>zoología</td></tr><tr><td>-fobia</td><td>aversión</td><td>fotofobia</td></tr>
</tbody></table>
<h3>Analogías</h3>
<p>Formula una oración que una el primer par y aplícala a las opciones: «El <b>médico</b> trabaja en el <b>hospital</b>» → «El <b>maestro</b> trabaja en la <b>escuela</b>». Relaciones frecuentes: parte–todo, causa–efecto, instrumento–usuario, profesión–lugar, grado (tibio–caliente), función y opuestos.</p>
<h3>Figuras retóricas</h3>
<ul>
<li><b>Símil:</b> compara con «como». <b>Metáfora:</b> identifica («tus ojos son luceros»).</li>
<li><b>Hipérbole:</b> exagera. <b>Personificación:</b> da cualidades humanas.</li>
<li><b>Paradoja:</b> contradicción aparente. <b>Anáfora:</b> repetición al inicio.</li>
<li><b>Aliteración:</b> repetición de sonidos. <b>Hipérbaton:</b> altera el orden habitual.</li>
</ul>`);

  T('razonamiento', 'Razonamiento matemático', `
<h3>Sucesiones</h3>
<p>Calcula las diferencias entre términos. Si son constantes, es aritmética; si las segundas diferencias son constantes, es cuadrática; si el cociente es constante, es geométrica. Revisa también sucesiones intercaladas (posiciones pares e impares).</p>
<div class="ejemplo"><b>Ejemplo.</b> 2, 6, 12, 20, … Diferencias: 4, 6, 8 → la siguiente es 10 → <b>30</b>.</div>
<h3>Proporciones</h3>
<ul>
<li><b>Directa:</b> a más, más. a/b = c/d.</li>
<li><b>Inversa:</b> a más, menos. a·b = c·d (6 obreros en 4 días = 8 obreros en 3 días).</li>
<li><b>Porcentaje:</b> parte = total × p/100. Un descuento del 20 % y otro del 15 % <b>no</b> suman 35 %: queda 0.80 × 0.85 = 68 % del precio.</li>
</ul>
<h3>Problemas de planteamiento</h3>
<ol><li>Define la incógnita con palabras.</li><li>Traduce cada frase a una igualdad.</li><li>Resuelve.</li><li>Comprueba que el resultado tenga sentido.</li></ol>
<table><thead><tr><th>Frase</th><th>Álgebra</th></tr></thead><tbody>
<tr><td>El doble de un número más cinco</td><td>2x + 5</td></tr><tr><td>El doble de la suma de un número y cinco</td><td>2(x + 5)</td></tr>
<tr><td>Tres números consecutivos</td><td>x, x+1, x+2</td></tr><tr><td>La edad de Ana hace 4 años</td><td>a − 4</td></tr></tbody></table>
<h3>Móviles y trabajo compartido</h3>
<p>Distancia = velocidad × tiempo. Si A hace una tarea en a horas y B en b horas, juntos tardan t con 1/t = 1/a + 1/b.</p>
<div class="clave">Cuando las opciones son números, probarlas en el enunciado suele ser más rápido que despejar.</div>`);

  T('abstracto', 'Razonamiento simbólico y abstracto', `
<p>Se trata de descubrir la regla que transforma una figura en la siguiente. Revisa un atributo a la vez.</p>
<ul>
<li><b>Giro:</b> ¿rota 45°, 90°? ¿En sentido horario o antihorario?</li>
<li><b>Reflejo:</b> una figura reflejada no puede obtenerse solo girándola.</li>
<li><b>Número:</b> ¿aumentan lados, puntos o líneas?</li>
<li><b>Relleno:</b> ¿alterna claro y oscuro?</li>
<li><b>Posición:</b> ¿un elemento recorre las esquinas?</li>
<li><b>Matrices:</b> analiza por filas y confirma por columnas.</li>
</ul>
<div class="figura">${F.svg(300, 80, [0, 1, 2, 3].map((i) => F.rect(10 + i * 72, 10, 60, 60, { rx: 8 }) + '<g transform="translate(' + (40 + i * 72) + ' 40) rotate(' + i * 90 + ')">' + F.arrow(0, 16, 0, -16, { w: 2.5 }) + '</g>').join(''), 'Flecha que gira 90 grados en cada paso')}<p class="pie">La flecha gira 90° en sentido horario en cada paso.</p></div>`);

  T('ingles', 'Inglés', `
<p>En muchos exámenes el inglés es de diagnóstico (no suma), pero conviene contestarlo: sirve para ubicarte.</p>
<h3>Tiempos verbales</h3>
<table><thead><tr><th>Tiempo</th><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Present simple</td><td>base (+s)</td><td>rutinas, hechos</td><td>She studies.</td></tr>
<tr><td>Present continuous</td><td>am/is/are + -ing</td><td>ahora mismo</td><td>She is studying.</td></tr>
<tr><td>Past simple</td><td>-ed / irregular</td><td>acción terminada</td><td>I went yesterday.</td></tr>
<tr><td>Past continuous</td><td>was/were + -ing</td><td>acción en curso en el pasado</td><td>I was reading when…</td></tr>
<tr><td>Present perfect</td><td>have/has + participio</td><td>experiencia; since/for</td><td>I have lived here since 2020.</td></tr>
<tr><td>Future</td><td>will / going to</td><td>decisión / plan</td><td>I will help you.</td></tr>
</tbody></table>
<h3>Condicionales</h3>
<ul><li>0: If you heat ice, it melts.</li><li>1: If it rains, we will stay.</li><li>2: If I had time, I would study.</li></ul>
<h3>Puntos que suelen preguntar</h3>
<ul>
<li><b>some/any</b>: some en afirmativas; any en negativas y preguntas.</li>
<li><b>much/many</b>: much para incontables; many para contables.</li>
<li><b>Comparativo:</b> taller than / more expensive than. <b>Superlativo:</b> the tallest / the most expensive.</li>
<li><b>in / on / at:</b> in June, on Monday, at 8:00.</li>
<li><b>Pasiva:</b> be + participio (The bridge was built in 1990).</li>
<li><b>Falsos amigos:</b> actually (en realidad), library (biblioteca), success (éxito).</li>
</ul>`);
})();
