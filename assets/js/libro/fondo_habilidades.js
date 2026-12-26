/* Ampliación: lectura, redacción, vocabulario, razonamiento, abstracto, habilidades blandas e inglés. */
(function () {
  'use strict';
  const F = window.EA.fondo;

  F('lectura', {
    intro: 'La comprensión lectora no pregunta lo que sabes del tema, sino lo que puedes sacar del texto que tienes enfrente. El temario de EXANI-II la organiza en tres ámbitos: estudio (ensayos académicos y textos argumentativos), literario (cuento y poema) y participación social (noticias y documentos administrativos). El del IPN agrega textos expositivos y figuras retóricas. En todos se repiten tres acciones: identificar información, interpretarla y evaluar la forma y el contenido.',
    tipos: [
      ['Localizar un dato', 'La respuesta está escrita en el texto, casi siempre dicha con otras palabras. Regresa al párrafo; no contestes de memoria.'],
      ['Idea principal o título', 'Debe cubrir todo el texto. Descarta la opción que solo resume un párrafo y la que promete más de lo que el texto trata.'],
      ['Inferir', 'No está escrito, pero se desprende. La opción correcta puede señalarse con el dedo: «lo sé por esta frase».'],
      ['Intención del autor', 'Informar, convencer, narrar, instruir o conmover. Fíjate en los verbos, los adjetivos valorativos y si pide hacer algo.'],
      ['Función de una parte', '¿Ese párrafo presenta, ejemplifica, contrasta, refuta o concluye? Los conectores lo delatan.'],
      ['Sentido de una palabra', 'Sustitúyela por cada opción dentro de la oración: gana la que no cambia el sentido.'],
      ['Comparar o evaluar', 'En textos dobles o con gráfica: en qué coinciden, en qué difieren y qué dato apoya qué afirmación.']
    ],
    fondo: `
<h3>Cómo está armado un texto argumentativo</h3>
<p>Casi todos tienen cuatro piezas: <b>tema</b> (de qué se habla), <b>tesis</b> (lo que el autor sostiene), <b>argumentos</b> (las razones que la apoyan) y <b>conclusión</b>. La tesis suele aparecer al final de la introducción o en la conclusión; para hallarla pregúntate «¿de qué me quiere convencer?». Distingue <b>hecho</b> (se puede comprobar) de <b>opinión</b> (valora): <i>debería, lamentablemente, es urgente</i> marcan opinión.</p>
<h3>Documentos y ritmo</h3>
<p>En oficios, convocatorias y contratos pregunta quién escribe, a quién, qué se pide u obliga, en qué plazo y con qué excepciones: lee con lupa fechas y la palabra «salvo». Como un texto suele traer varias preguntas, léelo bien una vez y anota la idea de cada párrafo en tres o cuatro palabras; así cada respuesta se localiza en segundos.</p>`,
    modelos: [
      ['«Las ciudades que sembraron árboles en sus banquetas no solo ganaron sombra. En verano sus calles registran temperaturas menores y la gente camina más. Sin embargo, sembrar no basta: un árbol sin riego ni espacio para sus raíces muere en pocos años.» ¿Cuál es la idea principal?',
        ['Los árboles urbanos traen beneficios, siempre que se les cuide después de plantarlos.', 'Las ciudades deben sembrar la mayor cantidad posible de árboles.', 'Los árboles mueren en las ciudades por falta de riego.', 'En verano la gente prefiere quedarse en casa.', 'Las banquetas anchas son la causa de que la gente camine más.'],
        'La tesis une los dos momentos del texto: beneficios y condición («sin embargo, sembrar no basta»). Pedir sembrar lo más posible ignora esa condición, y la muerte por falta de riego es solo un apoyo.'],
      ['En el mismo texto, ¿qué función cumple la oración que empieza con «Sin embargo»?',
        ['Poner una condición que limita lo afirmado antes.', 'Dar un ejemplo de las ciudades mencionadas.', 'Repetir la idea inicial con otras palabras.', 'Negar que los árboles tengan beneficios.', 'Presentar una causa de las temperaturas altas.'],
        '«Sin embargo» introduce un contraste: no niega los beneficios, advierte que dependen del cuidado. No es ejemplo ni repetición.'],
      ['«Mi abuelo guardaba las llaves de una casa que ya no existía. Las frotaba con el pulgar cuando creía que nadie lo miraba.» ¿Qué se puede inferir?',
        ['El abuelo extraña algo de su pasado y lo recuerda en privado.', 'El abuelo olvidó que la casa fue demolida.', 'El abuelo quiere vender las llaves antiguas.', 'El narrador vive en la casa del abuelo.', 'El abuelo trabajaba como cerrajero.'],
        'Guardar llaves inútiles y tocarlas a escondidas señala nostalgia íntima. Nada indica que haya olvidado la demolición ni que quiera venderlas.']
    ],
    trampas: [
      '<b>Verdadero pero irrelevante:</b> la opción aparece en el texto, pero no contesta lo que se preguntó.',
      '<b>Sentido común:</b> es cierta en la vida real, pero el texto no la dice ni la permite inferir.',
      '<b>Palabras absolutas:</b> «todos», «nunca», «únicamente» rara vez coinciden con un texto matizado.',
      'Leer la pregunta a medias: «¿cuál <b>no</b> se menciona?», «excepto», «según el segundo autor».',
      'Contestar con la primera idea del texto cuando la tesis aparece después de un «sin embargo».'
    ],
    dominar: [
      'Decir en una frase de qué trata un texto y qué sostiene el autor.',
      'Separar hechos de opiniones y causas de consecuencias.',
      'Reconocer narrador, figuras retóricas y partes de una noticia.',
      'Justificar cada respuesta señalando una línea del texto.'
    ]
  });

  F('redaccion', {
    intro: 'La redacción «indirecta» evalúa si sabes escribir sin pedirte que escribas: te da varias versiones o un fragmento con huecos y eliges la correcta. El temario de EXANI-II incluye registro, género textual (prólogo, ensayo, reseña, artículo de opinión, crónica y noticia), concordancia, cohesión, puntuación, acentuación y ortografía. El del IPN añade uso del gerundio, las formas de «porqué», fichas de investigación y formato APA.',
    tipos: [
      ['Elegir la oración correcta', 'Revisa en este orden: concordancia, tiempo verbal, preposiciones, puntuación y ortografía.'],
      ['Ordenar oraciones de un párrafo', 'Busca primero la que no depende de ninguna otra (presenta el tema). Los pronombres y conectores obligan el orden.'],
      ['Elegir el conector', 'Define la relación entre las dos ideas antes de ver las opciones: causa, contraste, consecuencia, suma.'],
      ['Puntuar un fragmento', 'Lee según el sentido, no según las pausas al hablar. Nunca coma entre sujeto y verbo.'],
      ['Acentuar y escribir bien', 'Homófonos, tilde diacrítica, mayúsculas y grafías parecidas.'],
      ['Reconocer género y registro', 'Una reseña valora una obra; una crónica narra en orden con la mirada del autor; una noticia informa sin opinar.']
    ],
    fondo: `
<h3>Detalles que separan a quien domina</h3>
<ul><li><b>Hiato</b> con vocal débil acentuada: siempre lleva tilde (<i>país, río, búho</i>).</li><li><b>Coma por verbo omitido:</b> «Yo estudio historia; mi hermana, biología».</li><li><b>Explicativa o especificativa:</b> «Los alumnos que estudiaron aprobaron» (solo esos) y «Los alumnos, que estudiaron, aprobaron» (todos).</li><li><b>Concordancia difícil:</b> «La mayoría de los alumnos aprobó» o «aprobaron» se admiten; «se venden casas»; «la caja de herramientas <b>está</b> llena» (manda el núcleo).</li><li><b>Fichas:</b> bibliográfica (libro), hemerográfica (periódico o revista) y de trabajo (resúmenes y citas). En APA, la cita dentro del texto lleva autor, año y página si es textual: (López, 2020, p. 15).</li></ul>`,
    modelos: [
      ['¿Cuál oración está escrita correctamente?',
        ['Hubo muchas dudas sobre el horario del examen.', 'Hubieron muchas dudas sobre el horario del examen.', 'Hubo muchas dudas sobre el horario, del examen.', 'Ubo muchas dudas sobre el horario del examen.', 'Hubo muchas duda sobre el horario del examen.'],
        '«Haber» en sentido de existir es impersonal y va en singular. La coma separaría el complemento de su núcleo y «hubieron» es el error más común.'],
      ['Completa: «Estudió todas las tardes; ______, no logró terminar la guía».',
        ['sin embargo', 'por lo tanto', 'es decir', 'porque', 'además'],
        'La segunda idea va contra lo esperado, así que se necesita un conector de contraste. «Por lo tanto» indicaría consecuencia y «es decir», explicación.'],
      ['¿En qué opción la puntuación hace que la frase signifique que <b>todos</b> los aspirantes llegaron temprano y entraron?',
        ['Los aspirantes, que llegaron temprano, entraron.', 'Los aspirantes que llegaron temprano entraron.', 'Los aspirantes que llegaron, temprano entraron.', 'Los, aspirantes que llegaron temprano entraron.', 'Los aspirantes que llegaron temprano, entraron.'],
        'Entre comas la oración es explicativa: aplica a todo el grupo. Sin comas es especificativa: solo entraron los que llegaron temprano.']
    ],
    trampas: [
      'Elegir la opción más larga o «elegante»: la correcta suele ser la más clara.',
      'Poner coma donde harías una pausa al hablar, por ejemplo entre sujeto y verbo.',
      'Confundir <i>a ver / haber</i>, <i>hay / ahí / ay</i>, <i>haya / halla / allá</i>, <i>sino / si no</i>.',
      'Fijarte solo en la ortografía cuando las cuatro opciones difieren en el orden o la concordancia.'
    ],
    dominar: [
      'Clasificar y acentuar cualquier palabra, incluidos hiatos y diacríticos.',
      'Explicar para qué sirve cada coma de un párrafo.',
      'Ordenar cinco oraciones guiándote por conectores y pronombres.',
      'Distinguir los géneros que menciona el temario y el registro formal del coloquial.'
    ]
  });

  F('vocabulario', {
    intro: 'La habilidad verbal mide relaciones entre palabras. Aparece como sección propia en algunos exámenes (por ejemplo, razonamiento o habilidad verbal) y dentro de la lectura en los demás, preguntando el significado de una palabra en su contexto.',
    tipos: [
      ['Sinónimos y antónimos', 'Arma una oración con la palabra y sustituye. Cuidado: entre las opciones de antónimos suele haber un sinónimo.'],
      ['Analogías', 'Convierte el par en una oración precisa: «el termómetro sirve para medir la temperatura». Prueba la misma oración con cada opción.'],
      ['Palabra que no pertenece', 'Nombra la característica que comparten las demás.'],
      ['Completar un enunciado', 'Busca la pista de signo: «aunque» pide lo contrario; «por eso», lo mismo.'],
      ['Significado por contexto', 'Ignora la definición que crees saber: decide por las palabras de alrededor.']
    ],
    fondo: `
<h3>Parónimos que se confunden</h3>
<p>Se parecen pero significan distinto: <i>infringir</i> (violar una norma) e <i>infligir</i> (causar un daño); <i>prescribir</i> (ordenar o caducar) y <i>proscribir</i> (prohibir); <i>absorber</i> (atraer un líquido) y <i>absolver</i> (perdonar); <i>actitud</i> (postura) y <i>aptitud</i> (capacidad).</p>`,
    modelos: [
      ['BRÚJULA es a ORIENTACIÓN como:',
        ['reloj es a hora', 'mapa es a papel', 'barco es a puerto', 'aguja es a hilo', 'viento es a vela'],
        'La relación es «instrumento que sirve para saber»: la brújula da la orientación y el reloj da la hora. «Mapa : papel» es objeto y material.'],
      ['Antónimo de <b>mitigar</b>:',
        ['agravar', 'suavizar', 'medir', 'ocultar', 'repetir'],
        'Mitigar es hacer menos intenso; lo contrario es agravar. «Suavizar» es su sinónimo y es la trampa clásica.'],
      ['«El informe era tan <b>prolijo</b> que nadie llegó a la última página». Prolijo significa:',
        ['extenso en exceso', 'falso', 'confuso', 'breve', 'elegante'],
        'La consecuencia (nadie terminó de leerlo) apunta a la extensión.']
    ],
    trampas: [
      'Elegir en las analogías una opción del mismo tema pero con otra relación.',
      'Invertir el orden: «parte : todo» no es lo mismo que «todo : parte».',
      'Marcar el sinónimo cuando piden antónimo (o al revés).',
      'Guiarte por el parecido de sonido entre palabras.'
    ],
    dominar: [
      'Nombrar la relación de una analogía antes de mirar las opciones.',
      'Deducir una palabra nueva a partir de prefijos y raíces.',
      'Usar las palabras de la tabla en una oración propia.'
    ]
  });

  F('razonamiento', {
    intro: 'El razonamiento matemático pide ordenar información y encontrar la regla. Las cuentas suelen ser sencillas; lo difícil es plantear. Los enunciados mezclan situaciones de la vida diaria: compras, viajes, trabajo compartido, edades, repartos, sucesiones y figuras.',
    tipos: [
      ['Sucesiones', 'Calcula diferencias; si no son constantes, diferencias de las diferencias, cocientes, o dos series intercaladas.'],
      ['Planteamiento', 'Nombra la incógnita, traduce frase por frase y verifica el resultado en el enunciado.'],
      ['Proporciones y porcentajes', 'Decide si es directa o inversa antes de operar.'],
      ['Móviles y trabajo', 'Usa d = v·t; en trabajo conjunto suma las fracciones que hace cada uno por unidad de tiempo.'],
      ['Lógica y orden', 'Dibuja una fila, tabla o diagrama. Empieza por el dato más restrictivo.']
    ],
    fondo: `
<h3>Método de cinco pasos</h3>
<ol><li>Lee la última oración: qué piden y en qué unidad.</li><li>Anota los datos.</li><li>Elige herramienta: ecuación, tabla, dibujo o probar opciones.</li><li>Resuelve.</li><li>Comprueba contra el enunciado y revisa que sea razonable.</li></ol>
<h3>Sumar y contar sin hacerlo uno por uno</h3>
<p>Suma de una progresión aritmética: n(a<sub>1</sub> + a<sub>n</sub>)/2 (del 1 al 100 es 5050). Con 3 camisas y 4 pantalones hay 3 × 4 = 12 combinaciones. Saludos entre n personas: n(n − 1)/2. Postes en una línea recta: número de intervalos + 1.</p>`,
    modelos: [
      ['¿Qué número sigue en 6, 11, 21, 41, …?',
        ['81', '61', '82', '76', '71'],
        'Las diferencias son 5, 10 y 20: se duplican, así que sigue +40. También: cada término es el doble del anterior menos 1.'],
      ['Una bomba vacía una cisterna en 4 horas y otra en 12 horas. Trabajando juntas, ¿en cuánto tiempo la vacían?',
        ['3 horas', '8 horas', '16 horas', '2 horas', '4 horas'],
        'Por hora vacían 1/4 + 1/12 = 1/3; tardan 3 horas. 8 es el promedio y 16 la suma: ambas mayores que la bomba rápida sola.'],
      ['Un pantalón con 20 % de descuento cuesta $480. ¿Cuánto costaba?',
        ['$600', '$576', '$500', '$560', '$640'],
        'Pagas el 80 %: 480 ÷ 0.8 = 600. Sumar el 20 % a 480 da 576, que no es lo mismo porque el porcentaje se calculó sobre el precio original.']
    ],
    trampas: [
      'Responder un valor intermedio (la edad de quien no preguntan, el subtotal).',
      'Promediar velocidades o tiempos: el promedio de velocidad es distancia total entre tiempo total.',
      'Mezclar minutos con horas o metros con kilómetros.',
      'Dar por hecha la regla de una sucesión con solo dos términos.'
    ],
    dominar: [
      'Resolver proporciones directas e inversas sin dudar cuál es.',
      'Traducir «el doble de», «tres más que», «la mitad de la suma».',
      'Verificar la respuesta en menos de 15 segundos.'
    ]
  });

  F('abstracto', {
    intro: 'El razonamiento abstracto o simbólico usa figuras para que no dependa del idioma ni de fórmulas. El temario del IPN lo pide como secuencias con patrones geométricos, operaciones de simetría, perspectivas y cortes de figuras.',
    tipos: [
      ['Figura que continúa la serie', 'Sigue un solo rasgo a la vez y elimina opciones con cada uno.'],
      ['Matriz con un hueco', 'Lee por filas y luego por columnas: ¿se suma, se resta, rota o se alterna?'],
      ['Analogía de figuras', 'Describe la transformación de A a B y aplícala a C.'],
      ['Rotación y reflejo', 'Una rotación conserva el orden de las partes; un reflejo lo invierte.'],
      ['Desarrollos y cortes', 'Identifica qué caras quedan opuestas o qué forma deja el corte.']
    ],
    fondo: `
<h3>Giros en series largas</h3>
<p>90° es un cuarto de vuelta. Cuatro giros de 90° regresan la figura al inicio: para saber cómo se ve la figura número n, divide (n − 1) entre 4 y usa solo el residuo.</p>
<h3>Cubos desarmados</h3>
<p>En un desarrollo, las caras separadas por una sola casilla en línea recta quedan opuestas, y dos caras opuestas nunca se ven a la vez. Con eso se descartan la mayoría de las opciones.</p>`,
    modelos: [
      ['Una flecha apunta hacia arriba y en cada paso gira 90° en sentido de las manecillas. ¿Hacia dónde apunta en la figura 7?',
        ['Hacia abajo', 'Hacia la derecha', 'Hacia la izquierda', 'Hacia arriba', 'En diagonal'],
        'Figura 1 arriba, 2 derecha, 3 abajo, 4 izquierda, 5 arriba, 6 derecha, 7 abajo. De la 1 a la 7 hay 6 giros; 6 ÷ 4 deja residuo 2 (media vuelta).'],
      ['Serie: triángulo, cuadrado, pentágono, … ¿Qué sigue?',
        ['Hexágono', 'Círculo', 'Rombo', 'Triángulo', 'Octágono'],
        'El número de lados aumenta de uno en uno: 3, 4, 5, 6.'],
      ['¿Qué letra se ve igual al reflejarla en un espejo vertical?',
        ['A', 'F', 'R', 'G', 'L'],
        'La A tiene un eje de simetría vertical. Las demás cambian al invertirse izquierda y derecha.']
    ],
    trampas: [
      'Elegir la figura que «se parece» sin comprobar todos los rasgos.',
      'Confundir rotación con reflejo: compara el orden de las partes en sentido horario.',
      'Perder mucho tiempo en una matriz: márcala y vuelve.'
    ],
    dominar: [
      'Describir en palabras la regla de una serie.',
      'Distinguir giro de reflejo a simple vista.',
      'Predecir la figura antes de mirar las opciones.'
    ]
  });

  F('blandas', {
    intro: 'Algunos exámenes, como el de la BUAP, incluyen habilidades blandas y toma de decisiones. No se estudia una fórmula: te ponen una situación escolar o de trabajo y eliges la actuación más adecuada. No encontramos publicación oficial de cómo se puntúa; contéstalas con la misma atención que las demás.',
    tipos: [
      ['Conflicto en un equipo', 'Primero escuchar y entender, después acordar. Ni ignorar ni imponer.'],
      ['Falta de tiempo', 'Priorizar por importancia y fecha, avisar pronto y repartir.'],
      ['Error propio', 'Reconocerlo, informar y proponer cómo corregirlo.'],
      ['Dilema ético', 'La opción honesta que además protege a las personas afectadas.'],
      ['Crítica recibida', 'Preguntar por ejemplos concretos y decidir qué cambiar.']
    ],
    fondo: `
<h3>Priorizar cuando todo urge</h3>
<table><thead><tr><th></th><th>Importante</th><th>Poco importante</th></tr></thead><tbody>
<tr><td class="izq"><b>Urgente</b></td><td class="izq">Hazlo ya</td><td class="izq">Acótalo o delégalo</td></tr>
<tr><td class="izq"><b>No urgente</b></td><td class="izq">Agéndalo (aquí va estudiar)</td><td class="izq">Elimínalo</td></tr>
</tbody></table>`,
    modelos: [
      ['Un integrante de tu equipo no ha entregado su parte y la exposición es en tres días. ¿Qué haces primero?',
        ['Hablar con la persona en privado, saber qué ocurre y acordar una fecha concreta.', 'Hacer su parte sin decirle nada.', 'Avisar de inmediato al profesor para que lo saque del equipo.', 'Reclamarle en el grupo de mensajes para que se apure.', 'Esperar al día de la exposición.'],
        'Atiende la causa, respeta a la persona y deja un plan verificable. Hacer su trabajo en silencio no resuelve nada; reportar sin hablar antes escala demasiado pronto.'],
      ['Descubres un error en un informe que ya entregaste. Lo más adecuado es:',
        ['Avisar cuanto antes y enviar la corrección.', 'Esperar a que alguien lo note.', 'Culpar a la fuente que consultaste.', 'Corregir tu copia y no decir nada.', 'Pedir a un compañero que lo reporte.'],
        'Reconocer a tiempo reduce el daño. Las demás opciones ocultan o evaden la responsabilidad.'],
      ['Tienes examen el viernes, una tarea para mañana y te invitan a una reunión hoy. ¿Qué decisión es más organizada?',
        ['Terminar la tarea, apartar un bloque para el examen y asistir solo si queda tiempo.', 'Ir a la reunión y desvelarte después.', 'Estudiar únicamente para el examen.', 'Pedir prórroga de la tarea sin intentarla.', 'Decidir en el momento según tus ganas.'],
        'Ordena por fecha e importancia sin abandonar ninguna obligación.']
    ],
    trampas: [
      'Elegir la opción «heroica» de hacerlo todo solo.',
      'Acudir a la autoridad antes de intentar resolver, salvo que haya riesgo, abuso o trampa.',
      'Opciones que suenan amables pero no resuelven («no pasa nada»).'
    ],
    dominar: [
      'Reconocer los cuatro estilos de comunicación.',
      'Justificar tu elección con: causa, respeto y solución sostenible.'
    ]
  });

  F('ingles', {
    intro: 'En EXANI-II el inglés suele ser diagnóstico (se reporta, pero en general no suma al puntaje de admisión); en otros exámenes sí cuenta, así que revisa tu convocatoria. El temario del IPN lo organiza por temas cotidianos: familia, pasatiempos, vacaciones, compras, trabajo, cine y noticias. Se pide leer textos breves (correos, anuncios, reseñas, reservaciones, artículos) y usar la gramática en contexto.',
    tipos: [
      ['Completar la oración', 'Busca la palabra de tiempo (yesterday, since, next week) y el sujeto antes de elegir el verbo.'],
      ['Idea principal de un texto breve', 'Lee título y primera oración; el propósito suele estar ahí.'],
      ['Dato específico', 'Localiza números, nombres, fechas y precios; lee la oración completa.'],
      ['Opinión o actitud', 'Adjetivos como great, disappointing, worth it.'],
      ['Vocabulario en contexto', 'Deduce por las palabras vecinas; no traduzcas todo.']
    ],
    fondo: `
<h3>Irregulares y matices frecuentes</h3>
<p>go–went–gone · buy–bought–bought · take–took–taken · see–saw–seen · write–wrote–written · make–made–made · give–gave–given · leave–left–left · think–thought–thought.</p><p><i>mustn’t</i> = está prohibido; <i>don’t have to</i> = no hace falta; <i>might</i> = tal vez. Más falsos amigos: <i>assist</i> (ayudar), <i>carpet</i> (alfombra), <i>attend</i> (asistir a), <i>realize</i> (darse cuenta), <i>exit</i> (salida).</p>`,
    modelos: [
      ['My sister ______ in Puebla since 2021.',
        ['has lived', 'lives', 'lived', 'is living', 'will live'],
        '«Since» indica una acción que empezó en el pasado y continúa: present perfect.'],
      ['«The museum is closed on Mondays. Students with an ID pay half price.» What can a student do?',
        ['Pay less by showing an ID.', 'Visit the museum on Monday.', 'Enter for free every day.', 'Buy two tickets for one.', 'Visit only on weekends.'],
        '«Half price» significa la mitad del precio, con identificación. No dice gratis y los lunes está cerrado.'],
      ['You ______ wear a uniform; it is optional.',
        ['don’t have to', 'mustn’t', 'can’t', 'shouldn’t', 'won’t'],
        'Optional = no es obligatorio. «Mustn’t» significaría prohibido.']
    ],
    trampas: [
      'Confundir <i>mustn’t</i> con <i>don’t have to</i>.',
      'Traducir palabra por palabra con falsos cognados.',
      'Olvidar la -s de he, she, it en presente.',
      'Usar past simple con <i>since</i> o <i>for</i> cuando la acción sigue.'
    ],
    dominar: [
      'Identificar el tiempo verbal por su señal.',
      'Entender un correo o anuncio de 80 palabras sin traducirlo.',
      'Reconocer los irregulares más comunes.'
    ]
  });
})();
