/* Reactivos adicionales para que los intentos consecutivos casi no se repitan. */
(function () {
  'use strict';
  const EA = window.EA;
  const s = 'Choose the correct option: ';

  EA.banco('ingles', null, [
    [s + 'My parents ___ in Puebla.', 'live|lives|is living|living|to live', 'Plural subject in the present simple.'],
    [s + 'He ___ like coffee.', 'doesn’t|don’t|isn’t|aren’t|not', 'Negative of the third person in present simple.'],
    [s + '___ you like music?', 'Do|Does|Are|Is|Have been', 'Question in present simple with «you».'],
    [s + 'We ___ to the museum last Sunday.', 'went|go|gone|going|goes', 'Past of «go».'],
    [s + 'She has ___ finished her project.', 'already|yet|ago|tomorrow|last', '«Already» in affirmative present perfect.'],
    [s + 'I haven’t seen that movie ___.', 'yet|already|since|ago|still now', '«Yet» in negative sentences.'],
    [s + 'They were born ___ 2008.', 'in|on|at|to|by the', '«In» for years.'],
    [s + 'The exam is ___ Monday.', 'on|in|at|to|of', '«On» for days.'],
    [s + 'There ___ many students in the library.', 'are|is|be|am|has', '«There are» + plural.'],
    [s + 'Can you speak ___ slowly, please?', 'more|much|most|many|very more', 'Comparative adverb.'],
    [s + 'This is ___ interesting book I have ever read.', 'the most|more|most of|the more|as', 'Superlative of long adjectives.'],
    [s + 'You ___ smoke inside the school.', 'mustn’t|don’t have to|may|should to|would', 'Prohibition.'],
    [s + 'I was reading when the phone ___.', 'rang|rings|ringing|has rung|ring', 'A short action interrupting a longer one.'],
    [s + 'She told me that she ___ tired.', 'was|is being|be|were being|has be', 'Reported speech shifts to the past.'],
    [s + 'The bridge ___ in 1990.', 'was built|built|is building|has build|was building up', 'Passive in the past.'],
    [s + 'If you heat ice, it ___.', 'melts|melt|would melt|melted|is melt', 'Zero conditional.'],
    [s + 'I’m looking forward to ___ you.', 'seeing|see|saw|seen|be seen', '«Look forward to» + gerund.'],
    [s + 'He is the boy ___ bike was stolen.', 'whose|who|which|whom|that his', 'Possessive relative.'],
    [s + 'We should ___ water.', 'save|to save|saving|saved|saves', 'Modal + base form.'],
    [s + 'She is ___ tall as her brother.', 'as|more|so than|than|like more', '«As… as».'],
    [s + 'I have ___ friends in Mexico City.', 'a few|a little|much|any of|less', 'Countable plural.'],
    [s + 'Please, give the book to ___.', 'her|she|hers|herself to|shes', 'Object pronoun.'],
    [s + 'Those shoes are ___.', 'mine|my|me|I|mines', 'Possessive pronoun.'],
    [s + 'He drives ___ than his father.', 'more carefully|carefuller|most careful|careful|more careful', 'Comparative of adverbs.'],
    ['What is the past tense of «buy»?', 'bought|buyed|brought|bay|bouth', 'Irregular verb.'],
    ['Choose the opposite of «early».', 'late|soon|fast|first|young', '«Late» is the antonym.'],
    ['What does «to borrow» mean?', 'pedir prestado|prestar|comprar|guardar|devolver', '«To lend» is «prestar».'],
    ['What does «success» mean?', 'éxito|suceso|salida|suerte|acceso', 'False cognate alert: «suceso» is «event».'],
    ['«The shop is closed on Sundays.» What does it mean?', 'La tienda no abre los domingos|La tienda abre solo los domingos|La tienda está cerca los domingos|La tienda cierra a las domingos 12|La tienda vende los domingos', '«Closed» means not open.'],
    [s + 'How ___ are you? I’m seventeen.', 'old|age|many|long|years', 'Asking about age.'],
    [s + 'My sister ___ a nurse.', 'is|are|have|does|am', 'Verb «to be».'],
    [s + 'Look! It ___.', 'is raining|rains yesterday|rain|raining is|has rain', 'Action happening now.'],
    [s + 'I ___ breakfast at seven every day.', 'have|has|am having yesterday|had have|having', 'Routine in present simple.'],
    [s + 'She asked me where I ___.', 'lived|do live|am living?|live did|living', 'Reported question keeps statement order.'],
    [s + 'They have been waiting ___ two hours.', 'for|since|during of|from|ago', 'Duration.']
  ]);

  EA.lectura('lectura_en', 'bikes', 'Bikes on campus', 'A university in our region wanted fewer cars near its classrooms. Instead of building a bigger parking lot, it bought one hundred bicycles that students can use for free with their ID card. At the beginning, only a few people tried them. After the university added safe paths and places to lock the bikes, the number of users grew quickly. Now some students say they arrive on time more often because they do not have to look for a parking space.', [
    ['What did the university want?', 'Fewer cars near classrooms|A bigger parking lot|More classrooms|Cheaper ID cards|A bike factory', 'The first sentence states the goal.'],
    ['How much do students pay to use a bike?', 'Nothing|One hundred pesos|The price of an ID|It depends on the distance|The text says it is expensive', 'They are free with the ID card.'],
    ['What made more people use the bikes?', 'Safe paths and places to lock them|A new parking lot|Higher fuel prices|A contest|Free classes', 'These were added later.'],
    ['Why do some students arrive on time more often?', 'They do not look for parking|They live on campus|Classes start later|They take a bus|The paths are shorter than roads', 'They avoid searching for a parking space.'],
    ['The word «grew» means…', 'increased|fell|stopped|changed color|broke', 'The number of users increased.']
  ]);

  const L = (id, titulo, texto, rows) => EA.lectura('lectura', id, titulo, texto, rows);

  L('abejas', 'Las otras abejas',
    'Cuando se habla de abejas casi siempre se piensa en la abeja melífera, la de las colmenas y la miel. Sin embargo, existen miles de especies, y la mayoría no vive en grandes sociedades: muchas son solitarias y anidan en el suelo o en tallos huecos. En el sureste de México, además, los pueblos mayas crían desde hace siglos abejas sin aguijón, entre ellas la llamada xunan kab, cuya miel tiene usos alimentarios y medicinales tradicionales.\n\nEsta diversidad importa porque no todas las flores se polinizan igual. Algunas plantas liberan su polen solo cuando el insecto vibra sobre ellas, algo que ciertos abejorros hacen y la abeja melífera no. Proteger únicamente a una especie, por tanto, no basta. Conservar franjas de vegetación silvestre y reducir los plaguicidas beneficia a un conjunto de polinizadores que trabaja sin que lo notemos.', [
      ['¿Cuál es la idea principal?', 'La diversidad de abejas es importante para la polinización y requiere protección más amplia.|Solo existe la abeja melífera.|La miel es el único producto de las abejas.|Los plaguicidas benefician a los polinizadores.|Las abejas sin aguijón no producen miel.', 'El texto defiende la conservación de muchas especies.'],
      ['Según el texto, la mayoría de las especies de abejas…', 'no vive en grandes sociedades|produce miel en colmenas|tiene el mismo nido|no poliniza|habita solo en el sureste', 'Muchas son solitarias.'],
      ['¿Qué es la xunan kab?', 'Una abeja sin aguijón criada por pueblos mayas|Una flor del sureste|Un tipo de plaguicida|Un abejorro del norte|Una miel industrial', 'Se menciona en el primer párrafo.'],
      ['¿Qué ejemplo demuestra que no basta una sola especie?', 'Plantas que liberan polen solo con la vibración de ciertos abejorros|La miel medicinal|Los nidos en el suelo|El número de colmenas|El uso de tallos huecos', 'La abeja melífera no hace esa vibración.'],
      ['El conector «por tanto» indica…', 'una conclusión|una oposición|un ejemplo|una condición|una secuencia temporal', 'Introduce la consecuencia del argumento.'],
      ['¿Qué medida propone el texto?', 'Conservar vegetación silvestre y reducir plaguicidas|Aumentar las colmenas industriales|Eliminar los abejorros|Prohibir la miel|Trasladar las abejas a laboratorios', 'Está al final.']
    ]);

  L('tiempo', 'La hora que acordamos',
    'Durante siglos, cada ciudad fijó su propia hora según el paso del Sol: cuando este alcanzaba su punto más alto, era mediodía. El sistema funcionaba mientras los viajes eran lentos. El ferrocarril lo volvió un problema. Un tren que recorría cientos de kilómetros atravesaba numerosas horas locales, lo que confundía a los pasajeros y podía provocar accidentes.\n\nPara resolverlo, las compañías ferroviarias y después los gobiernos adoptaron zonas horarias. En 1884, una conferencia internacional en Washington acordó tomar el meridiano de Greenwich como referencia. La adopción mundial fue gradual, y todavía hoy los países ajustan sus husos por razones prácticas o políticas, de modo que las fronteras horarias rara vez siguen líneas rectas. La hora que marca nuestro reloj es, en buena medida, un acuerdo.', [
      ['¿Qué determinaba originalmente la hora de una ciudad?', 'La posición del Sol|El ferrocarril|Un acuerdo internacional|El meridiano de Greenwich|El gobierno federal', 'El mediodía era cuando el Sol estaba más alto.'],
      ['¿Por qué el ferrocarril volvió problemático el sistema?', 'Los trayectos cruzaban muchas horas locales distintas|Los trenes no tenían relojes|El Sol cambió de posición|Los viajes eran lentos|No había pasajeros', 'Causaba confusión y riesgo.'],
      ['¿Qué se acordó en 1884?', 'Tomar Greenwich como meridiano de referencia|Eliminar las zonas horarias|Fijar la hora según cada ciudad|Construir más vías|Trazar husos perfectamente rectos', 'Fue en Washington.'],
      ['¿Por qué las fronteras horarias rara vez son rectas?', 'Los países las ajustan por razones prácticas o políticas|La Tierra es plana|Los trenes las dibujan|El Sol no es puntual|Greenwich cambia cada año', 'Lo dice el segundo párrafo.'],
      ['La última oración significa que…', 'la hora oficial resulta de convenciones humanas|los relojes no sirven|la hora depende del ánimo|no existe el mediodía|el Sol fue inventado', 'Es un acuerdo social.'],
      ['El texto está organizado como…', 'problema y solución a lo largo del tiempo|lista de instrucciones|diálogo|descripción de un paisaje|reseña de un libro', 'Plantea la dificultad y su remedio.']
    ]);

  L('lenguas', 'Cuando se apaga una lengua',
    'En México se hablan, además del español, decenas de lenguas indígenas con múltiples variantes. Varias tienen muy pocos hablantes, casi todos personas mayores. Una lengua no desaparece de golpe: se debilita cuando los padres dejan de transmitirla, a menudo para evitar a sus hijos la discriminación que ellos sufrieron.\n\nLo que se pierde no es solo un vocabulario. Cada lengua organiza de manera particular el conocimiento sobre plantas, parentescos o paisajes, y guarda cantos y relatos difíciles de traducir sin perder matices. Grabarla y elaborar diccionarios ayuda, pero un archivo no conversa. Para que viva, necesita espacios donde usarse: el hogar, la escuela, la radio, los trámites públicos y también las redes sociales, donde algunos jóvenes la llevan a canciones y videos.', [
      ['Según el texto, ¿cómo suele debilitarse una lengua?', 'Los padres dejan de transmitirla|Se prohíbe en un solo día|Los diccionarios la sustituyen|Los jóvenes la cantan|Se traduce demasiado', 'El proceso es gradual.'],
      ['¿Qué motivo para no transmitirla se menciona?', 'Evitar a los hijos la discriminación|La falta de papel|La existencia de la radio|La prohibición de grabarla|El exceso de hablantes', 'Aparece en el primer párrafo.'],
      ['«Un archivo no conversa» significa que…', 'documentar no basta para mantener viva la lengua|los archivos son inútiles|los archivos hablan otra lengua|no se debe grabar|solo importa la escritura', 'Una lengua vive en el uso.'],
      ['¿Cuál NO es un espacio de uso mencionado?', 'Los bancos extranjeros|El hogar|La escuela|La radio|Las redes sociales', 'Los demás sí aparecen.'],
      ['Además del vocabulario, se pierde…', 'una forma de organizar conocimientos y relatos|el alfabeto latino|la geografía física|la posibilidad de hablar español|la agricultura moderna', 'Plantas, parentescos, paisajes, cantos.'],
      ['La actitud del autor ante la conservación es…', 'favorable y propositiva|indiferente|burlona|contraria|resignada sin propuestas', 'Sugiere cómo mantenerla viva.']
    ]);

  L('calor', 'Islas de calor',
    'En una tarde de verano, el centro de una ciudad puede estar varios grados más caliente que el campo que la rodea. A este fenómeno se le llama isla de calor urbana. El asfalto y el concreto absorben radiación durante el día y la liberan lentamente por la noche; los edificios altos dificultan la circulación del aire, y los motores y aparatos de aire acondicionado expulsan todavía más calor.\n\nLas soluciones no requieren tecnología extraordinaria. Los árboles dan sombra y, al transpirar, enfrían el aire; las superficies claras reflejan más radiación que las oscuras; los pavimentos permeables permiten que el agua se infiltre y luego se evapore. Conviene empezar por las colonias con menos áreas verdes, que suelen ser también aquellas con menos recursos para protegerse de las altas temperaturas.', [
      ['¿Qué es una isla de calor urbana?', 'Una zona de la ciudad más cálida que sus alrededores rurales|Un terreno rodeado de agua caliente|Un tipo de desierto|Un parque con sombra|Una ola marina', 'Se define al inicio.'],
      ['¿Por qué las noches urbanas siguen calientes?', 'El asfalto y el concreto liberan lentamente el calor|Los árboles transpiran|El campo envía calor|Las superficies claras reflejan|El agua se infiltra', 'Acumulan radiación de día.'],
      ['¿Cuál de estas es una solución mencionada?', 'Usar superficies claras|Pintar todo de negro|Construir edificios más altos|Usar más motores|Quitar árboles', 'Reflejan más radiación.'],
      ['¿Por qué se sugiere priorizar ciertas colonias?', 'Tienen menos áreas verdes y menos recursos|Son las más frías|Tienen más parques|Están en el campo|No tienen habitantes', 'Es un criterio de equidad.'],
      ['La palabra «permeables» se refiere a pavimentos que…', 'dejan pasar el agua|son muy oscuros|repelen la luz|se derriten|no se pueden pisar', 'Permiten la infiltración.'],
      ['¿Qué enunciado es coherente con el texto?', 'El diseño urbano influye en la temperatura.|El calor urbano no puede reducirse.|Los árboles calientan el aire.|El campo siempre es más caliente.|El aire acondicionado enfría las calles.', 'Los materiales y la vegetación importan.']
    ]);

  L('ajedrez', 'Jugar contra la máquina',
    'En 1997, una computadora de IBM llamada Deep Blue venció en un encuentro al campeón mundial de ajedrez, Garry Kasparov. Muchos anunciaron el fin del juego: si una máquina podía ganar, ¿qué sentido tenía que las personas siguieran jugando? Ocurrió lo contrario. Los programas se volvieron herramientas de entrenamiento accesibles, los aficionados pudieron analizar sus partidas y jugadores de lugares sin grandes maestros encontraron cómo mejorar.\n\nEl ajedrez no se practica solo para producir la jugada perfecta. Importan el reto, la competencia entre personas y la historia que cada partida cuenta. La experiencia sugiere una lección prudente: que una herramienta supere a alguien en una tarea no elimina necesariamente el valor de aprenderla, aunque sí puede cambiar la manera de hacerlo.', [
      ['¿Qué ocurrió en 1997?', 'Deep Blue venció a Kasparov en un encuentro|Kasparov inventó el ajedrez|IBM prohibió el juego|Un aficionado venció a una máquina|Se creó el primer tablero', 'Lo dice la primera oración.'],
      ['¿Qué predicción no se cumplió?', 'Que el ajedrez perdería sentido para las personas|Que habría programas de entrenamiento|Que los aficionados analizarían partidas|Que las máquinas mejorarían|Que habría competencias', 'Ocurrió lo contrario.'],
      ['¿Qué beneficio trajeron los programas?', 'Permitieron entrenar a personas sin grandes maestros cerca|Eliminaron la competencia|Hicieron imposible aprender|Impidieron analizar partidas|Redujeron los jugadores a máquinas', 'Fueron herramientas accesibles.'],
      ['La lección que propone el autor es que…', 'una herramienta más capaz puede transformar el aprendizaje sin quitarle valor|las máquinas deben prohibirse|no vale la pena aprender nada|solo importa ganar|el ajedrez terminó', 'Es la conclusión.'],
      ['El propósito de la pregunta «¿qué sentido tenía…?» es…', 'presentar la inquietud que luego se responde|pedir datos al lector|negar el hecho de 1997|cambiar de tema|dar una instrucción', 'Es un recurso argumentativo.'],
      ['Según el texto, además de la jugada perfecta importan…', 'el reto, la competencia y la historia de cada partida|el precio del tablero|la marca de la computadora|la duración del torneo de 1997|el país de las piezas', 'Segundo párrafo.']
    ]);

  L('maiz', 'El teocinte y la paciencia',
    'Si alguien viera una planta de teocinte difícilmente pensaría en el maíz. Sus «mazorcas» tienen apenas unos cuantos granos, envueltos cada uno en una cubierta dura. Sin embargo, los estudios genéticos indican que de un teocinte proviene el maíz actual, domesticado hace unos nueve mil años en el sur de lo que hoy es México.\n\nAquella transformación no fue obra de un laboratorio ni de una sola generación. Los agricultores guardaban para sembrar las semillas de las plantas que más les convenían: granos más grandes, más fáciles de desgranar, que no se cayeran antes de la cosecha. Repetida durante siglos, esa selección cambió la planta a tal grado que hoy el maíz difícilmente puede reproducirse sin ayuda humana. Las numerosas razas mexicanas son resultado de esa larga conversación entre personas y ambientes.', [
      ['¿Qué relación existe entre el teocinte y el maíz?', 'El maíz proviene de un teocinte domesticado.|El teocinte proviene del maíz industrial.|No tienen relación.|Son el mismo grano con otro nombre comercial.|El teocinte es un fertilizante.', 'Lo indican los estudios genéticos.'],
      ['¿Cómo ocurrió la transformación?', 'Por la selección de semillas durante muchas generaciones|En un laboratorio moderno|En una sola cosecha|Por una helada|Por la importación de semillas', 'Segundo párrafo.'],
      ['¿Cuál de estos rasgos favorecían los agricultores?', 'Que los granos no se cayeran antes de la cosecha|Que las cubiertas fueran más duras|Que hubiera menos granos|Que la planta no diera fruto|Que los granos fueran más pequeños', 'Se enumeran los rasgos convenientes.'],
      ['Se infiere que el maíz actual…', 'depende en gran medida del cuidado humano|se reproduce mejor sin personas|no cambió en nueve mil años|apareció hace un siglo|es igual al teocinte', 'Difícilmente se reproduce sin ayuda.'],
      ['«Larga conversación entre personas y ambientes» alude a…', 'la adaptación mutua lograda por el cultivo en distintos lugares|un diálogo grabado|una reunión política|el ruido del campo|un libro antiguo', 'Es una metáfora.'],
      ['¿Qué título resume mejor el texto?', 'Cómo la selección humana creó el maíz|El teocinte, una plaga|Laboratorios del siglo XXI|Recetas con maíz|El clima del sur de México', 'Abarca el tema central.']
    ]);

  EA.banco('arte', null, [
    ['¿Qué cultura construyó la pirámide de Kukulcán en Chichén Itzá?', 'Maya|Mexica|Olmeca|Zapoteca|Teotihuacana', 'El Castillo está en Yucatán.'],
    ['¿Qué artista realizó la escultura del «David» en Florencia?', 'Miguel Ángel|Bernini|Donatello|Rodin|Rafael', 'Se terminó en 1504.'],
    ['¿Quién pintó «La Gioconda»?', 'Leonardo da Vinci|Rafael|Tiziano|Velázquez|Caravaggio', 'Se conserva en el Louvre.'],
    ['¿Qué movimiento se caracteriza por captar la luz del momento con pinceladas sueltas?', 'Impresionismo|Cubismo|Neoclasicismo|Gótico|Minimalismo', 'Monet es su figura más conocida.'],
    ['¿Qué pintora mexicana es célebre por sus autorretratos?', 'Frida Kahlo|María Izquierdo|Remedios Varo|Leonora Carrington|Olga Costa', 'Nació en Coyoacán.'],
    ['El principio «la forma sigue a la función» se asocia con…', 'la arquitectura y el diseño modernos|el barroco|el rococó|el arte rupestre|el gótico flamígero', 'Lo popularizó Louis Sullivan.'],
    ['¿Qué arquitecto mexicano recibió el Premio Pritzker en 1980?', 'Luis Barragán|Pedro Ramírez Vázquez|Mario Pani|Juan O’Gorman|Ricardo Legorreta', 'Destacó por el color y la luz.'],
    ['¿Qué sistema de proyección mantiene las tres dimensiones con ejes a 120°?', 'Isométrico|Diédrico|Cónico de tres puntos|Caballera a 45°|Cilíndrico oblicuo frontal', 'Las medidas en los ejes conservan la misma escala.'],
    ['En el dibujo técnico, una línea de trazo y punto suele representar…', 'un eje de simetría|una arista visible|una arista oculta|un sombreado|una medida', 'Indica ejes y centros.'],
    ['¿Qué es la textura en diseño?', 'La cualidad táctil o visual de una superficie|La distancia entre objetos|El punto de fuga|La escala del plano|El color de fondo exclusivamente', 'Puede ser real o simulada.'],
    ['¿Cuáles son colores complementarios en el círculo cromático tradicional?', 'Rojo y verde|Rojo y naranja|Azul y violeta|Amarillo y naranja|Verde y azul', 'Se ubican en posiciones opuestas.'],
    ['Un dibujo a escala 2:1 es…', 'una ampliación al doble|una reducción a la mitad|de tamaño natural|una reducción 200 veces|sin proporción', 'El primer número corresponde al dibujo.'],
    ['¿Qué sólido se genera al girar un rectángulo sobre uno de sus lados?', 'Cilindro|Cono|Esfera|Prisma triangular|Pirámide', 'Es un sólido de revolución.'],
    ['¿Qué sólido se obtiene al girar un triángulo rectángulo sobre un cateto?', 'Cono|Cilindro|Esfera|Cubo|Toroide', 'El otro cateto describe la base.'],
    ['¿Qué estilo europeo recuperó las formas grecorromanas en el siglo XVIII?', 'Neoclásico|Barroco|Románico|Art nouveau|Expresionismo', 'En México destaca el Palacio de Minería.'],
    ['¿Quién diseñó el Palacio de Minería de la Ciudad de México?', 'Manuel Tolsá|Adamo Boari|Antonio Rivas Mercado|Francisco Guerrero y Torres|Lorenzo Rodríguez', 'Es obra neoclásica.'],
    ['¿Qué movimiento artístico explora los sueños y el inconsciente?', 'Surrealismo|Realismo|Futurismo|Puntillismo|Constructivismo', 'André Breton publicó su manifiesto en 1924.'],
    ['La regla de los tercios sirve para…', 'componer una imagen ubicando elementos en líneas guía|calcular la escala|mezclar pigmentos|medir ángulos|cortar papel', 'Ayuda al equilibrio visual.']
  ]);

  EA.banco('literatura', null, [
    ['¿Qué obra anónima narra las hazañas de Rodrigo Díaz de Vivar?', 'Cantar de mio Cid|La Celestina|El conde Lucanor|Libro de buen amor|El Lazarillo de Tormes', 'Es un cantar de gesta castellano.'],
    ['¿A qué subgénero pertenece «La vida de Lazarillo de Tormes»?', 'Novela picaresca|Novela de caballerías|Novela pastoril|Novela gótica|Epopeya', 'Un pícaro narra su vida.'],
    ['¿Quién escribió «La vida es sueño»?', 'Pedro Calderón de la Barca|Lope de Vega|Tirso de Molina|Juan Ruiz de Alarcón|Moratín', 'Obra del Siglo de Oro.'],
    ['¿Qué dramaturgo nacido en la Nueva España escribió «La verdad sospechosa»?', 'Juan Ruiz de Alarcón|Fernando de Rojas|José Zorrilla|Rodolfo Usigli|Emilio Carballido', 'Desarrolló su obra en España.'],
    ['¿Quién es el autor de «El gesticulador»?', 'Rodolfo Usigli|Vicente Leñero|Hugo Argüelles|Sergio Magaña|Luisa Josefina Hernández', 'Obra clave del teatro mexicano.'],
    ['¿Qué autor argentino escribió «Ficciones»?', 'Jorge Luis Borges|Adolfo Bioy Casares|Ernesto Sabato|Julio Cortázar|Ricardo Piglia', 'Reúne cuentos como «La biblioteca de Babel».'],
    ['¿Quién escribió «Rayuela»?', 'Julio Cortázar|Carlos Fuentes|José Donoso|Juan Carlos Onetti|Alejo Carpentier', 'Puede leerse en distintos órdenes.'],
    ['¿Qué poeta chiapaneco escribió «Los amorosos»?', 'Jaime Sabines|Rosario Castellanos|Efraín Huerta|José Emilio Pacheco|Ramón López Velarde', 'Es uno de sus poemas más conocidos.'],
    ['¿Quién escribió «La suave patria»?', 'Ramón López Velarde|Amado Nervo|Salvador Díaz Mirón|Manuel Acuña|Manuel Gutiérrez Nájera', 'Poema publicado en 1921.'],
    ['¿Qué novela breve de José Emilio Pacheco narra el recuerdo infantil de Carlos en la colonia Roma?', 'Las batallas en el desierto|La tumba|Gazapo|Aura|El apando', 'Se publicó en 1981.'],
    ['¿Quién escribió «Aura»?', 'Carlos Fuentes|Juan José Arreola|Sergio Pitol|Salvador Elizondo|Juan Villoro', 'Está narrada en segunda persona.'],
    ['¿Qué rasgo distingue al mito frente a la leyenda?', 'Explica orígenes del mundo mediante dioses o seres sobrenaturales|Siempre tiene fecha exacta|Es un texto científico|Carece de relato|Trata solo de personas vivas', 'La leyenda suele ligarse a lugares o personajes concretos.'],
    ['El recurso de empezar un relato «en medio de la acción» se llama…', 'in medias res|flashforward final|epílogo|prólogo dramático|anagnórisis', 'Es propio de la épica clásica.'],
    ['El salto hacia el pasado dentro de una narración es una…', 'analepsis|prolepsis|elipsis métrica|sinécdoque|paradoja', 'También llamada retrospección.']
  ]);

  EA.banco('filosofia', null, [
    ['¿Qué corriente sostiene que solo existe la materia?', 'Materialismo|Idealismo|Dualismo|Espiritualismo|Solipsismo', 'Se opone al idealismo.'],
    ['¿Quién propuso la teoría de las Ideas o Formas?', 'Platón|Aristóteles|Demócrito|Epicteto|Protágoras', 'El mundo sensible imita al inteligible.'],
    ['«El hombre es la medida de todas las cosas» es una frase de…', 'Protágoras|Sócrates|Parménides|Zenón|Plotino', 'Resume el relativismo sofista.'],
    ['¿Qué pensador medieval propuso cinco vías para demostrar la existencia de Dios?', 'Tomás de Aquino|Agustín de Hipona|Anselmo|Ockham|Abelardo', 'Están en la Suma teológica.'],
    ['¿Qué autor escribió «El príncipe»?', 'Nicolás Maquiavelo|Tomás Moro|Erasmo|Bodin|Campanella', 'Tratado de teoría política.'],
    ['¿Qué filósofa mexicana es conocida por impulsar la reflexión filosófica y el feminismo en el siglo XX?', 'Graciela Hierro|Hannah Arendt|Simone Weil|Judith Butler|María Zambrano', 'Fue pionera de la filosofía feminista en México.'],
    ['¿Qué autora escribió «El segundo sexo»?', 'Simone de Beauvoir|Hannah Arendt|Virginia Woolf|Mary Wollstonecraft|Rosa Luxemburgo', 'Publicado en 1949.'],
    ['Una inferencia que va de casos particulares a una conclusión general es…', 'inductiva|deductiva|analítica|tautológica|contradictoria', 'Su conclusión es probable, no necesaria.'],
    ['Un enunciado que es verdadero en todos los casos posibles por su forma es una…', 'tautología|contradicción|contingencia|falacia|hipótesis', 'Ejemplo: p o no p.'],
    ['¿Qué estudia la axiología?', 'Los valores|El ser|El conocimiento científico únicamente|Los astros|La historia natural', 'Trata sobre qué es valioso.']
  ]);

  EA.banco('administracion', null, [
    ['¿Qué autor describió la burocracia como forma de organización racional?', 'Max Weber|Elton Mayo|Peter Drucker|Douglas McGregor|Mary Parker Follett', 'Basada en reglas y jerarquía.'],
    ['Los experimentos de Hawthorne dieron origen a la escuela de…', 'las relaciones humanas|la administración científica|la burocracia|la calidad total|la contingencia', 'Asociada con Elton Mayo.'],
    ['¿Qué ciclo de mejora continua se resume como PHVA?', 'Planear, hacer, verificar y actuar|Producir, hallar, vender y ahorrar|Pedir, hacer, validar y archivar|Planear, honrar, ver y asumir|Probar, hacer, vigilar y anular', 'Ciclo de Deming.'],
    ['El conjunto de valores y prácticas compartidas en una empresa es su…', 'cultura organizacional|organigrama|balance|razón social|inventario', 'Influye en el comportamiento.'],
    ['¿Qué documento describe paso a paso cómo realizar las actividades de un puesto o área?', 'Manual de procedimientos|Estado de resultados|Acta constitutiva|Factura|Pagaré', 'Estandariza el trabajo.'],
    ['La relación entre lo producido y los recursos empleados es la…', 'productividad|rentabilidad fiscal|liquidez|solvencia|antigüedad', 'Más con lo mismo eleva la productividad.'],
    ['El «cliente interno» de una organización es…', 'el personal o área que recibe el trabajo de otra|un comprador extranjero|un competidor|un proveedor de materia prima|el gobierno', 'La calidad también se entrega internamente.'],
    ['La capacidad de pagar deudas de corto plazo se llama…', 'liquidez|productividad|plusvalía|depreciación|amortización', 'Se evalúa con activos circulantes.']
  ]);

  EA.banco('derecho', null, [
    ['¿Qué artículo constitucional protege el derecho a no ser molestado sin mandamiento escrito de autoridad competente?', 'Artículo 16|Artículo 3|Artículo 27|Artículo 123|Artículo 115', 'El mandamiento debe fundar y motivar.'],
    ['¿Qué artículo regula al municipio libre?', 'Artículo 115|Artículo 1|Artículo 49|Artículo 94|Artículo 130', 'Es la base del gobierno municipal.'],
    ['La mayoría de edad en México se alcanza a los…', '18 años|16 años|21 años|15 años|25 años', 'Se adquiere capacidad de ejercicio.'],
    ['Una ley entra en vigor normalmente a partir de…', 'la fecha que fije tras su publicación oficial|su redacción como borrador|la opinión de la prensa|su discusión en comisiones|que la conozca toda persona', 'La publicación es indispensable.'],
    ['¿Qué principio obliga a la autoridad a actuar solo cuando la ley la faculta?', 'Legalidad|Autonomía de la voluntad|Buena fe mercantil|Reciprocidad|Oportunidad', 'Los particulares, en cambio, pueden hacer lo no prohibido.'],
    ['El derecho mercantil regula principalmente…', 'los actos de comercio y a los comerciantes|los delitos|la relación laboral|la adopción|las elecciones', 'Su base es el Código de Comercio.'],
    ['¿Cuál es una sanción propia del derecho civil?', 'La indemnización por daños|La prisión|El decomiso penal|La destitución electoral|La deportación', 'Busca reparar el daño.'],
    ['El órgano encargado de investigar los delitos es…', 'el Ministerio Público|el Registro Civil|el INE|el Banco de México|la Condusef', 'Ejerce la acción penal.']
  ]);

  EA.banco('economia', null, [
    ['La curva de posibilidades de producción muestra…', 'las combinaciones máximas de bienes con los recursos disponibles|los precios históricos|la deuda pública|el número de empresas|la inflación esperada', 'Ilustra escasez y costo de oportunidad.'],
    ['Si la demanda de un bien cambia mucho ante cambios de precio, se dice que es…', 'elástica|inelástica|nula|constante|inferior', 'La elasticidad mide la sensibilidad.'],
    ['El mercado donde pocas empresas dominan la oferta es un…', 'oligopolio|monopolio|monopsonio|mercado perfecto|trueque', 'Las decisiones de una afectan a las otras.'],
    ['¿Qué es la deflación?', 'La caída generalizada y sostenida de precios|El alza de salarios|La pérdida del empleo|El aumento de la deuda|La subida del tipo de cambio', 'Es lo contrario de la inflación.'],
    ['Las remesas son…', 'dinero enviado por migrantes a sus familias|impuestos a las ventas|préstamos del banco central|ganancias de la bolsa|cuotas sindicales', 'Son relevantes para México.'],
    ['La política monetaria la conduce en México…', 'el Banco de México|la Cámara de Diputados|la Secretaría del Trabajo|el INEGI|los municipios', 'Ajusta la tasa de referencia.'],
    ['Un bien cuya demanda baja cuando aumenta el ingreso se llama…', 'inferior|normal|de lujo|complementario|público', 'Los consumidores lo sustituyen.'],
    ['El valor agregado es…', 'lo que cada etapa productiva añade al valor de los insumos|el precio de la materia prima|el total de impuestos|el costo de la publicidad|la deuda de la empresa', 'Sumado, permite calcular el PIB.']
  ]);

  EA.banco('psicologia', null, [
    ['Un refuerzo negativo consiste en…', 'retirar un estímulo desagradable para aumentar una conducta|castigar una conducta|ignorar siempre|dar un premio material|reducir una conducta con dolor', '«Negativo» significa retirar, no castigar.'],
    ['La adolescencia se caracteriza en la teoría de Erikson por la crisis de…', 'identidad frente a confusión de roles|confianza frente a desconfianza|autonomía frente a vergüenza|generatividad frente a estancamiento|integridad frente a desesperación', 'Se define quién se es.'],
    ['La permanencia del objeto se logra en la etapa…', 'sensoriomotora|preoperacional|de operaciones concretas|de operaciones formales|de latencia', 'Según Piaget.'],
    ['El olvido rápido al inicio fue descrito con la curva de…', 'Ebbinghaus|Yerkes-Dodson|Gauss|Weber|Pávlov', 'La pérdida es mayor en las primeras horas.'],
    ['La tendencia a buscar información que confirme lo que ya creemos es el sesgo de…', 'confirmación|anclaje|disponibilidad|retrospectiva|autoridad', 'Afecta las decisiones.'],
    ['La empatía es la capacidad de…', 'comprender lo que siente otra persona|memorizar datos|controlar reflejos|calcular con rapidez|imitar sonidos', 'Es parte de la inteligencia emocional.'],
    ['¿Qué estructura cerebral es clave para formar recuerdos nuevos?', 'Hipocampo|Cerebelo|Bulbo raquídeo|Hipófisis|Tálamo exclusivamente', 'Su daño dificulta memorizar.'],
    ['Las teorías de la Gestalt estudiaron principalmente…', 'la percepción y la organización de las formas|los reflejos salivales|los sueños|los tipos de personalidad|la genética', 'Ley de cierre, proximidad, etc.']
  ]);

  EA.banco('salud', null, [
    ['¿Cuál es la principal vía de transmisión del VIH?', 'Relaciones sexuales sin protección y contacto con sangre|Compartir cubiertos|Saludar de mano|Picaduras de mosquito|Nadar en albercas', 'El preservativo reduce el riesgo.'],
    ['¿Qué nutriente es indispensable para formar y reparar tejidos?', 'Proteínas|Azúcares simples|Cafeína|Sodio|Colorantes', 'Aportan aminoácidos.'],
    ['El calcio y la vitamina D son importantes sobre todo para…', 'los huesos|la visión nocturna|el olfato|el color del cabello|la audición', 'Previenen problemas óseos.'],
    ['La automedicación con antibióticos favorece…', 'la resistencia bacteriana|la inmunidad colectiva|la vitamina K|una mejor digestión|la hidratación', 'Las bacterias resistentes se seleccionan.'],
    ['¿Qué examen de laboratorio permite detectar anemia?', 'Biometría hemática|Examen de la vista|Radiografía dental|Electroencefalograma|Audiometría', 'Mide hemoglobina y células.'],
    ['¿Cuál es la primera acción ante una quemadura leve?', 'Enfriar con agua corriente a temperatura fresca|Aplicar pasta de dientes|Romper las ampollas|Cubrir con mantequilla|Frotar con hielo directo', 'Se evita dañar más el tejido.'],
    ['La actividad física recomendada para adultos es de al menos…', '150 minutos moderados por semana|10 minutos al mes|8 horas diarias|una vez al año|solo caminar en casa al despertar', 'Recomendación de la OMS.'],
    ['¿Qué estudia la epidemiología?', 'La distribución y causas de las enfermedades en las poblaciones|La piel|Los huesos fósiles|La mente individual|La composición de rocas', 'Apoya la salud pública.']
  ]);
})();
