/* Ampliación de física, química, biología y salud. Texto y reactivos originales. */
(function () {
  'use strict';
  const F = window.EA.fondo;

  F('fisica', {
    intro: 'Los temarios coinciden en mecánica (unidades, vectores, movimiento, leyes de Newton, trabajo y energía), materia y fluidos, calor, electricidad y magnetismo, ondas y óptica. El del IPN es el más extenso y baja hasta electrostática, circuitos e inducción. Las preguntas combinan conceptos («¿qué pasa si…?») con sustituciones cortas en una fórmula.',
    tipos: [
      ['Concepto', 'Explica con la ley, no con la intuición: sin fuerza neta no cambia la velocidad.'],
      ['Sustituir en fórmula', 'Anota datos con unidades, conviértelas al SI y despeja antes de operar.'],
      ['Relación entre variables', '«Si se duplica la distancia, ¿qué pasa con la fuerza?» Mira el exponente.'],
      ['Leer una gráfica', 'En posición-tiempo la pendiente es velocidad; en velocidad-tiempo es aceleración y el área es distancia.'],
      ['Aplicación cotidiana', 'Frenos hidráulicos (Pascal), flotación (Arquímedes), aislantes, lentes.']
    ],
    fondo: `
<h3>Leer una fórmula sin números</h3>
<p>Muchas preguntas piden qué pasa si cambias una variable. Si está multiplicando arriba, el resultado cambia en la misma proporción; si está al cuadrado, en su cuadrado (doble velocidad, cuádruple energía cinética); si divide, al revés (doble distancia, fuerza eléctrica o gravitacional a la cuarta parte).</p>
<h3>Antes de sustituir</h3>
<p>Pasa gramos a kilogramos (÷1000), centímetros a metros (÷100), minutos a segundos (×60) y km/h a m/s (÷3.6). En el tiro parabólico trata por separado los dos ejes: el horizontal con velocidad constante y el vertical con la gravedad; el tiempo es el mismo para ambos.</p>`,
    modelos: [
      ['Un auto parte del reposo y acelera 3 m/s<sup>2</sup> durante 4 s. ¿Qué distancia recorre?',
        ['24 m', '12 m', '48 m', '7 m', '36 m'],
        'd = at<sup>2</sup>/2 = 3 × 16 / 2 = 24 m. 12 es la velocidad final (m/s) y 48 sale si olvidas dividir entre 2.'],
      ['Dos cargas se atraen con fuerza F. Si la distancia entre ellas se duplica, la fuerza es:',
        ['F/4', 'F/2', '2F', '4F', 'F'],
        'La ley de Coulomb depende de 1/r<sup>2</sup>: al duplicar r, la fuerza queda dividida entre 4.'],
      ['Dos resistencias de 6 Ω en paralelo se conectan a 12 V. ¿Qué corriente total circula?',
        ['4 A', '1 A', '2 A', '36 A', '0.5 A'],
        'En paralelo equivalen a 3 Ω; I = 12/3 = 4 A. Si las sumas como en serie (12 Ω) obtienes 1 A.']
    ],
    trampas: [
      'No convertir g a kg, cm a m o minutos a segundos.',
      'Creer que un objeto que se mueve necesita una fuerza constante para seguir.',
      'Confundir masa con peso y calor con temperatura.',
      'Olvidar que la energía cinética crece con el cuadrado de la velocidad.'
    ],
    dominar: [
      'Las tres leyes de Newton con un ejemplo propio de cada una.',
      'Elegir la ecuación de cinemática según el dato que falta.',
      'Resolver un circuito en serie y uno en paralelo.',
      'Interpretar gráficas de movimiento.'
    ]
  });

  F('quimica', {
    intro: 'Se pregunta materia y mezclas, modelos atómicos, tabla periódica, enlaces, nomenclatura, reacciones y balanceo, estequiometría, disoluciones, ácidos y bases y química orgánica. El temario del IPN agrega gases, equilibrio, termoquímica y electroquímica. Suelen dar la tabla periódica cuando hace falta, pero no lo des por hecho: confírmalo en tu convocatoria.',
    tipos: [
      ['Clasificar', 'Elemento, compuesto o mezcla; cambio físico o químico; tipo de enlace o reacción.'],
      ['Contar partículas', 'Z = protones; A = protones + neutrones; los electrones cambian en los iones.'],
      ['Nombrar o escribir fórmulas', 'Identifica la función química y usa los números de oxidación para que la suma sea cero.'],
      ['Balancear', 'Cuenta átomos de cada lado y ajusta coeficientes, nunca subíndices.'],
      ['Calcular', 'Pasa a moles, usa la proporción de la ecuación y regresa a gramos.']
    ],
    fondo: `
<h3>De dónde sale cada compuesto</h3>
<ul><li>Metal + oxígeno → óxido básico; óxido básico + agua → hidróxido.</li><li>No metal + oxígeno → óxido ácido; óxido ácido + agua → oxiácido.</li><li>Ácido + hidróxido → sal + agua.</li></ul>
<h3>Terminaciones orgánicas</h3>
<p>Alcohol -ol · aldehído -al · cetona -ona · ácido carboxílico -oico · amina -amina · éster -ato de -ilo · alcano -ano · alqueno -eno · alquino -ino.</p>
<h3>Agentes y propiedades</h3>
<p>Quien se oxida es el <b>agente reductor</b>; quien se reduce, el <b>oxidante</b>. Los compuestos iónicos suelen ser sólidos que conducen fundidos o disueltos; los covalentes, de puntos de fusión más bajos y mal conductores; los metales conducen y son maleables y dúctiles.</p>`,
    modelos: [
      ['Un átomo tiene número atómico 17 y número de masa 35. ¿Cuántos neutrones tiene?',
        ['18', '17', '35', '52', '16'],
        'Neutrones = A − Z = 35 − 17 = 18. 17 son los protones.'],
      ['Al balancear C<sub>3</sub>H<sub>8</sub> + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O, el coeficiente del O<sub>2</sub> es:',
        ['5', '10', '7', '3', '4'],
        'Salen 3 CO<sub>2</sub> y 4 H<sub>2</sub>O: hay 6 + 4 = 10 átomos de oxígeno, o sea 5 moléculas de O<sub>2</sub>. 10 cuenta átomos, no moléculas.'],
      ['Se disuelven 117 g de NaCl (58.5 g/mol) hasta completar 2 L. ¿Cuál es la molaridad?',
        ['1 M', '2 M', '58.5 M', '4 M', '0.5 M'],
        'Son 117/58.5 = 2 mol en 2 L: 1 M. El 2 son los moles; falta dividir entre los litros.']
    ],
    trampas: [
      'Cambiar subíndices para balancear.',
      'Confundir mezcla homogénea con compuesto.',
      'Creer que pH 2 es «dos veces» más ácido que pH 4: es 100 veces.',
      'Invertir oxidación y reducción.'
    ],
    dominar: [
      'Nombrar óxidos, hidróxidos, ácidos y sales.',
      'Predecir el tipo de enlace.',
      'Balancear y hacer un cálculo mol–gramo.',
      'Reconocer los grupos funcionales.'
    ]
  });

  F('biologia', {
    intro: 'Los temarios cubren célula y biomoléculas, metabolismo (fotosíntesis y respiración), división celular, genética, evolución, clasificación de los seres vivos, cuerpo humano y ecología. El del IPN agrega microscopía, tejidos y desarrollo embrionario. Predominan las preguntas de identificar función y ordenar procesos.',
    tipos: [
      ['Función de un organelo o molécula', 'Asocia cada uno con un verbo: ribosoma sintetiza, mitocondria respira.'],
      ['Comparar', 'Procariota/eucariota, animal/vegetal, mitosis/meiosis.'],
      ['Cruzas genéticas', 'Cuadro de Punnett; distingue genotipo de fenotipo.'],
      ['Ordenar un proceso', 'Fases de la mitosis, recorrido del alimento, circulación.'],
      ['Situación ecológica', 'Sigue la cadena alimentaria y predice qué población sube o baja.']
    ],
    fondo: `
<h3>Etapas y lugares</h3>
<table><thead><tr><th>Etapa</th><th>Dónde ocurre</th><th>Qué recordar</th></tr></thead><tbody>
<tr><td class="izq">Glucólisis</td><td class="izq">Citoplasma</td><td class="izq">Glucosa → piruvato</td></tr>
<tr><td class="izq">Ciclo de Krebs</td><td class="izq">Matriz mitocondrial</td><td class="izq">Libera CO<sub>2</sub></td></tr>
<tr><td class="izq">Cadena de transporte</td><td class="izq">Crestas mitocondriales</td><td class="izq">La que más ATP aporta</td></tr>
</tbody></table>
<h3>Finos de genética</h3>
<p>Un codón (tres bases) indica un aminoácido. La mitosis sigue profase, metafase, anafase y telofase. En la profase I de la meiosis hay entrecruzamiento, que genera variedad. En la herencia ligada al X, los hombres expresan el alelo recesivo con una sola copia.</p>`,
    modelos: [
      ['¿En qué organelo ocurre la mayor producción de ATP en una célula eucariota?',
        ['Mitocondria', 'Ribosoma', 'Aparato de Golgi', 'Núcleo', 'Lisosoma'],
        'El ciclo de Krebs y la cadena de transporte ocurren en la mitocondria.'],
      ['Se cruza una planta Aa con una aa (A = flor morada dominante). ¿Qué proporción de la descendencia se espera con flor blanca?',
        ['1/2', '1/4', '3/4', '0', '1'],
        'La planta aa siempre aporta a; la mitad de las veces la otra también: 1/2 es aa. 1/4 corresponde a la cruza Aa × Aa.'],
      ['Si en un tramo de ADN el 30 % de las bases es adenina, ¿qué porcentaje es guanina?',
        ['20 %', '30 %', '70 %', '40 %', '60 %'],
        'A = T = 30 %; quedan 40 % entre C y G, iguales: 20 % cada una.']
    ],
    trampas: [
      'Decir que las plantas no respiran: hacen fotosíntesis y respiración.',
      'Confundir cromosoma, cromátida y gen.',
      'Creer que la evolución ocurre en un individuo: ocurre en poblaciones.',
      'Invertir arterias (salen del corazón) y venas (regresan).'
    ],
    dominar: [
      'Dibujar una célula y explicar cada parte.',
      'Comparar mitosis y meiosis.',
      'Resolver cruzas simples y ligadas al sexo.',
      'Explicar el recorrido de la sangre y del alimento.'
    ]
  });

  F('salud', {
    intro: 'Corresponde a las áreas médico-biológicas y a módulos como premedicina y ciencias de la salud. Un temario de EXANI-II con módulos de Medicina agrupa salud pública, anatomía y fisiología, biología celular y microbiología, y bioquímica. Confirma en tu convocatoria qué módulos presentas: cambian según la carrera.',
    tipos: [
      ['Salud pública', 'Salud y enfermedad, tríada ecológica, cadena epidemiológica y niveles de prevención.'],
      ['Ubicación anatómica', 'Planos, posición anatómica y términos de dirección.'],
      ['Función de un sistema', 'Qué órgano, qué hormona, qué efecto.'],
      ['Microorganismos', 'Diferencias entre virus, bacterias, hongos y parásitos.'],
      ['Caso breve', 'Identifica el dato clave antes de ver las opciones.']
    ],
    fondo: `
<h3>Hormonas que se preguntan</h3>
<table><thead><tr><th>Hormona</th><th>Glándula</th><th>Efecto</th></tr></thead><tbody>
<tr><td class="izq">Insulina / glucagón</td><td class="izq">Páncreas</td><td class="izq">Baja / sube la glucosa</td></tr>
<tr><td class="izq">Tiroxina</td><td class="izq">Tiroides</td><td class="izq">Regula el metabolismo</td></tr>
<tr><td class="izq">Adrenalina</td><td class="izq">Suprarrenales</td><td class="izq">Prepara para la acción</td></tr>
<tr><td class="izq">Antidiurética</td><td class="izq">La libera la hipófisis posterior</td><td class="izq">Conserva agua</td></tr>
</tbody></table>
<h3>Farmacología básica</h3>
<p><b>Farmacocinética:</b> lo que el cuerpo hace al fármaco (absorción, distribución, metabolismo y excreción). <b>Farmacodinamia:</b> lo que el fármaco hace al cuerpo. Grupos: analgésicos (dolor), antiinflamatorios (inflamación), antibióticos (bacterias), antihipertensivos (presión alta) y anestésicos (bloquean la sensibilidad).</p>`,
    modelos: [
      ['Aplicar una vacuna es una medida de prevención:',
        ['primaria', 'secundaria', 'terciaria', 'de rehabilitación', 'de diagnóstico'],
        'Actúa antes de que la enfermedad aparezca.'],
      ['¿Cuál es un <b>síntoma</b>?',
        ['Dolor de cabeza', 'Temperatura de 39 °C', 'Presión de 140/90', 'Erupción en la piel', 'Glucosa de 180 mg/dL'],
        'Lo refiere la persona y no puede medirlo directamente quien la atiende. Las demás se observan o miden.'],
      ['El plano que divide el cuerpo en una parte anterior y otra posterior es el:',
        ['coronal (frontal)', 'sagital', 'transversal', 'medio', 'oblicuo'],
        'El sagital separa derecha e izquierda; el transversal, arriba y abajo.']
    ],
    trampas: [
      'Recetar antibióticos contra virus.',
      'Confundir derecha e izquierda: siempre son las del paciente.',
      'Intercambiar signo y síntoma.',
      'Creer que la ósmosis mueve soluto: mueve agua.'
    ],
    dominar: [
      'Ubicar órganos con términos anatómicos.',
      'Clasificar acciones por nivel de prevención.',
      'Relacionar hormona, glándula y efecto.'
    ]
  });
})();
