/* Temas complementarios de las guías y los apuntes de «Ideas clave» de cada capítulo.
   Material propio: explica los temas de donde salen las preguntas de los simuladores. */
(function () {
  'use strict';
  const EA = window.EA;
  const lista = (items) => '<ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul>';
  const tabla = (cab, filas) => '<table><thead><tr>' + cab.map((c) => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' +
    filas.map((f) => '<tr>' + f.map((c) => '<td class="izq">' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  const tema = (t, cuerpo) => '<h3>' + t + '</h3>' + cuerpo;
  const p = (t) => '<p>' + t + '</p>';

  const extra = {
    redaccion: [
      tema('Partes de la oración', p('El <b>sujeto</b> es de quien se dice algo y concuerda en número con el verbo. Puede ir al final: en «En el patio jugaban <u>varios niños</u>», el sujeto son los niños, no el patio.') +
        tabla(['Elemento', 'Cómo reconocerlo', 'Ejemplo'], [
          ['Objeto directo', 'Recibe la acción. Se sustituye por lo, la, los, las', 'Leí <u>la carta</u> → <u>la</u> leí'],
          ['Objeto indirecto', 'A quién o para quién. Se sustituye por le, les', 'Envié flores <u>a mi abuela</u> → <u>le</u> envié flores'],
          ['Adverbio', 'Modifica al verbo: cómo, cuándo, dónde. Muchos terminan en -mente', 'Contestó <u>tranquilamente</u>'],
          ['Voz pasiva', 'El sujeto recibe la acción: ser + participio + por', 'El puente <u>fue construido por</u> ingenieros'],
          ['Imperativo', 'Modo que ordena, pide o aconseja', '<u>Guarda</u> tu teléfono'],
          ['Superlativo', 'Grado máximo del adjetivo: -ísimo o muy', 'Un día <u>larguísimo</u>']
        ])),
      tema('Funciones del lenguaje', tabla(['Función', 'Intención', 'Ejemplo'], [
        ['Referencial', 'Informar hechos', 'El agua hierve a 100 °C al nivel del mar.'],
        ['Apelativa', 'Influir en el receptor', '¡No olvides tu ficha!'],
        ['Emotiva', 'Expresar lo que se siente', '¡Qué nervios tengo!'],
        ['Poética', 'Cuidar la forma del mensaje', 'El tiempo es un río sin orillas.'],
        ['Fática', 'Abrir o mantener el contacto', '¿Me escuchas?'],
        ['Metalingüística', 'Hablar del propio idioma', '«Vaca» se escribe con v.']
      ])),
      tema('Textos, fuentes y citas', lista([
        'El <b>ensayo argumentativo</b> defiende una tesis con argumentos; el <b>expositivo</b> explica. Ambos suelen ordenarse en introducción, desarrollo y conclusión.',
        'La <b>conclusión</b> retoma las ideas centrales y cierra; no abre temas nuevos.',
        'La <b>idea principal</b> resume al párrafo entero; las demás la explican o la ejemplifican.',
        'Un <b>hecho</b> se puede comprobar; una <b>opinión</b> expresa un juicio («la mejor», «me gusta», «más interesante»).',
        '<b>Paráfrasis</b>: decir con tus palabras lo que dice un texto. <b>Cita textual</b>: copiarlo entre comillas, por lo común después de dos puntos.',
        '<b>Fuente primaria</b>: testimonio de la época (cartas, actas, fotografías). <b>Secundaria</b>: lo que otros escriben sobre ella.',
        'Referencia APA: Apellido, Inicial. <u>(Año)</u>. Título. Editorial. El año va justo después del autor.',
        'Un buen <b>título</b> anuncia el tema y el enfoque. En una <b>carta formal</b> se usa trato respetuoso: «Por medio de la presente solicito…».'
      ])),
      tema('Redactar con claridad', tabla(['Problema', 'Qué es', 'Cómo se corrige'], [
        ['Ambigüedad', 'Admite dos lecturas: «Ana vio a Rosa en su casa»', 'Precisar de quién: «en la casa de Rosa»'],
        ['Pleonasmo', 'Palabras que sobran: «subir arriba»', '«subir»'],
        ['Cacofonía', 'Sonidos repetidos que molestan: «la actuación causó sensación y emoción»', 'Cambiar o reordenar palabras'],
        ['Repetición', 'La misma palabra una y otra vez', 'Usar que, cuyo, donde o un sinónimo'],
        ['Queísmo', 'Falta «de»: «estoy seguro que»', '«estoy seguro de que»'],
        ['Dequeísmo', 'Sobra «de»: «pienso de que»', '«pienso que»'],
        ['Gerundio mal usado', '«Una caja conteniendo libros»', '«Una caja que contiene libros»'],
        ['Gerundio sin sujeto claro', '«Saliendo de casa, empezó a llover»', '«Cuando yo salía de casa, empezó a llover»']
      ]) + p('<b>Cuyo</b> indica posesión y concuerda con lo poseído: «la autora, cuy<u>as</u> novel<u>as</u>…». Para expresar <b>finalidad</b> se usan <i>para</i>, <i>a fin de</i> y <i>con el objeto de</i>.')),
      tema('Ortografía que más se pregunta', lista([
        '<b>Tilde diacrítica</b> (distingue palabras iguales): tú/tu, él/el, mí/mi, sí/si, sé/se, más/mas, té/te, dé/de.',
        '<b>Coma de vocativo</b>: separa el nombre de la persona a quien se habla: «Luis, ven pronto».',
        '<b>Dos puntos</b>: antes de una enumeración anunciada («Traje tres cosas: lápiz, goma y ficha») y antes de una cita.',
        '<b>Mayúsculas</b>: nombres propios y de instituciones (Universidad Nacional). Los días y los meses van en minúscula.',
        '<b>Haber impersonal</b> va en singular: «hubo muchos asistentes», no «hubieron».',
        '<b>Condicional irreal</b>: «Si <u>tuviera</u> dinero, viajaría» (no «tendría»).',
        'Palabras que suelen confundirse: exhibir, atravesar, volver, biblioteca, ocupar, absorber, exigir.'
      ])),
      tema('Raíces y prefijos', tabla(['Raíz o prefijo', 'Significa', 'Ejemplos'], [
        ['anti-', 'contra', 'antídoto, antisocial'], ['bio-', 'vida', 'biología, biografía'], ['crono-', 'tiempo', 'cronómetro, cronología'],
        ['-metro', 'medida', 'termómetro, perímetro'], ['geo-', 'tierra', 'geografía'], ['hidro-', 'agua', 'hidratar'], ['auto-', 'por sí mismo', 'autonomía'],
        ['hipo- / hiper-', 'debajo / exceso', 'hipotermia, hipertensión'], ['pre- / post-', 'antes / después', 'prefijo, posdata']
      ]))
    ],
    vocabulario: [
      tema('Más palabras y sus contrarios', tabla(['Palabra', 'Significa', 'Lo contrario'], [
        ['acérrimo', 'muy firme, tenaz', 'débil'], ['altruista', 'que ayuda sin buscar beneficio', 'egoísta'], ['ambiguo', 'que admite varias interpretaciones', 'claro'],
        ['austero', 'sencillo, sin lujos', 'lujoso'], ['conscripción', 'reclutamiento', 'licenciamiento'], ['efímero', 'que dura poco', 'duradero'],
        ['fortuito', 'que ocurre por azar', 'previsto'], ['inminente', 'a punto de ocurrir, próximo', 'lejano'], ['lacónico', 'breve al hablar', 'extenso'],
        ['loable', 'digno de elogio', 'reprochable'], ['meticuloso', 'minucioso, cuidadoso', 'descuidado'], ['ostentar', 'exhibir con orgullo', 'ocultar'],
        ['prolijo', 'extenso en exceso', 'conciso'], ['vehemente', 'apasionado, impetuoso', 'indiferente'], ['abstenerse', 'privarse voluntariamente de algo', 'participar'],
        ['perspicaz', 'agudo para entender', 'torpe'], ['exacerbar', 'agravar, intensificar', 'atenuar'], ['fehaciente', 'que da fe, comprobable', 'dudoso']
      ])),
      tema('Tipos de analogía', p('Una analogía pide la misma relación en otra pareja. Di la relación con una oración («el ___ sirve para…») y pruébala en cada opción.') +
        tabla(['Relación', 'Ejemplos'], [
          ['Herramienta y quien la usa', 'bisturí : cirujano · pinzas : mecánico · aguja : costurera'],
          ['Parte y todo', 'hoja : árbol · pétalo : flor · tecla : piano'],
          ['Individuo y conjunto', 'abeja : enjambre · pez : cardumen · lobo : manada'],
          ['Instrumento y lo que mide', 'termómetro : temperatura · barómetro : presión atmosférica · reloj : tiempo'],
          ['Unidad y magnitud', 'kilogramo : masa · litro : capacidad · metro : longitud'],
          ['Origen y resultado', 'semilla : planta · huevo : ave'],
          ['Autor y obra', 'escritor : novela · compositor : sinfonía'],
          ['Órgano y función', 'ojo : ver · oído : escuchar'],
          ['Necesidad y acción', 'hambre : comer · sed : beber'],
          ['Especialista y objeto', 'cardiólogo : corazón · dermatólogo : piel'],
          ['Algo y por dónde va', 'río : cauce · tren : vía'],
          ['Opuestos', 'frío : calor · oscuridad : luz']
        ])),
      tema('El que no pertenece', p('Busca la categoría que comparten casi todas las palabras (mamíferos, emociones positivas, instrumentos de cuerda) y descarta la que se sale: un pez entre mamíferos, la tristeza entre formas de alegría. Cuidado con las trampas: la ballena es mamífero aunque viva en el mar.'))
    ],
    blandas: [
      tema('Trabajo en equipo', lista([
        'Ante un problema con un compañero, primero <b>habla en privado</b> y pregunta qué le pasa; escalar o hacerlo tú todo viene después.',
        'Cada tarea necesita <b>responsable y fecha de entrega</b>.',
        'Si hay dos propuestas, pide que cada quien explique la suya y compárenlas con criterios, no por quién insiste más.',
        'Para integrar a alguien nuevo: pide su opinión y dale una tarea concreta.',
        'Si ves un riesgo en una decisión, dilo con datos y propón cómo reducirlo.'
      ])),
      tema('Comunicación asertiva', p('Ser asertivo es decir lo que piensas <b>con claridad y respeto</b>: ni callarlo ni agredir.') + lista([
        'Para decir que no: dilo claro, explica el motivo y, si puedes, ofrece una alternativa.',
        'Ante una objeción molesta: escucha, responde con evidencia y ofrece revisar el punto.',
        'Ante una crítica: separa lo útil del tono y pide ejemplos.',
        'Empatía es entender cómo lo vive la otra persona, aunque no estés de acuerdo.',
        'Ante un comentario discriminatorio: señalar con respeto que no es aceptable y apoyar a quien lo recibió.',
        'Si estás enojado, espera antes de enviar y pregúntate si lo dirías de frente.'
      ])),
      tema('Organización y decisiones', lista([
        'Ordena por <b>fecha y peso</b>; reparte el trabajo en un calendario y divide lo grande en pasos pequeños.',
        'Una meta útil dice qué, cuánto y cuándo: «resolver 10 problemas de lunes a viernes».',
        'Para decidir: define el problema, reúne información, compara opciones y revisa el resultado.',
        'Con información incompleta y plazo encima: decide con lo que hay, anota tus supuestos y revisa después.',
        'Si cambian las condiciones, ajusta el plan sin perder de vista el objetivo.',
        'Para elegir carrera pesan más el plan de estudios, el campo laboral y tus intereses y aptitudes.',
        'Contra la distracción: teléfono fuera de la vista y bloques de estudio con descansos.'
      ])),
      tema('Ética y pensamiento crítico', lista([
        'No aceptes respuestas filtradas ni ventajas que perjudiquen a otros.',
        'Si cometiste un error, avísalo pronto y entrega la corrección. Si no llegarás a un plazo, avisa antes.',
        'Devuelve lo que no es tuyo a su dueño o a la autoridad de la escuela.',
        'Antes de creer o compartir una noticia: revisa fuente, fecha y si otros medios serios la confirman.',
        'Cambiar de opinión ante buenas pruebas es pensar bien, no perder.',
        'Antes de pedir ayuda, inténtalo y ubica el paso donde te atoraste. Al ayudar, explica el procedimiento y deja que la otra persona resuelva.',
        'Ante los nervios: respira lento y empieza por la primera pregunta que sí sabes.'
      ]))
    ],
    fisica: [tema('Tres principios que se preguntan siempre', tabla(['Principio', 'Qué dice', 'Dónde se ve'], [
      ['Arquímedes', 'Un cuerpo en un fluido recibe un empuje hacia arriba igual al peso del fluido que desaloja: E = ρ·V·g', 'Barcos que flotan, globos'],
      ['Inducción electromagnética (Faraday)', 'Un campo magnético que cambia genera una corriente en un conductor', 'Generadores, transformadores'],
      ['Conservación de la energía', 'La energía no se crea ni se destruye, solo se transforma', 'Presas: energía potencial → cinética → eléctrica']
    ]))],
    quimica: [tema('Disoluciones, pH y tendencias', lista([
      'En una disolución, el <b>disolvente</b> es el componente en mayor proporción; el <b>soluto</b> es el que se disuelve en él.',
      'La escala de <b>pH</b> va de 0 a 14: menor que 7 es ácido y mayor que 7 es básico. Cuanto más ácida es la disolución, <b>menor</b> es su pH.',
      'La <b>electronegatividad</b> aumenta de izquierda a derecha en un periodo y de abajo hacia arriba en un grupo. El flúor es el más electronegativo.'
    ]))],
    biologia: [
      tema('Ideas sobre la evolución', lista([
        '<b>Lamarck</b> propuso que los cambios por uso o desuso se heredan; hoy se sabe que no es así.',
        '<b>Darwin</b> (y Wallace) propusieron la <b>selección natural</b>: sobreviven y se reproducen más los individuos mejor adaptados.',
        'Los fósiles con rasgos intermedios, como <b>Archaeopteryx</b> (dientes como reptil y plumas como ave), son evidencia del paso gradual entre grupos.'
      ])),
      tema('Hongos, bacterias y virus', lista([
        'Los <b>hongos</b> no hacen fotosíntesis: digieren la materia por fuera y la <b>absorben</b>.',
        'Los <b>virus</b> no son células y solo se reproducen dentro de una. El resfriado lo causan virus; la COVID-19, un <b>coronavirus</b> (SARS-CoV-2).',
        'Los <b>antibióticos</b> actúan contra bacterias, no contra virus. Usarlos sin necesidad favorece la resistencia.'
      ]))
    ],
    salud: [
      tema('El cuerpo en datos', lista([
        'El <b>cráneo</b> protege el encéfalo. El <b>fémur</b> es el hueso más largo y resistente.',
        'El <b>páncreas</b> produce insulina; cuando falla su producción o su efecto aparece la <b>diabetes mellitus</b>, con glucosa elevada en sangre.',
        'El <b>sistema inmunitario</b> defiende contra agentes patógenos.',
        'Grupos sanguíneos: <b>O negativo</b> es donador universal de glóbulos rojos; AB positivo, receptor universal.'
      ])),
      tema('Prevención y cuidados', lista([
        'Lavarse las manos con agua y jabón es la medida más sencilla y eficaz contra muchas infecciones.',
        'Actividad física en adultos: al menos <b>150 minutos</b> moderados (o 75 vigorosos) por semana.',
        'El <b>VIH</b> se transmite por relaciones sexuales sin protección, por sangre (agujas compartidas) y de madre a hijo. No se transmite por abrazos ni por compartir cubiertos.',
        'Infecciones de transmisión sexual: sífilis, gonorrea, VPH, VIH, entre otras.',
        '<b>Aséptico</b>: libre de microorganismos patógenos.',
        'En el hospital, <b>enfermería</b> se encarga del cuidado continuo del paciente.'
      ]))
    ],
    historia_mx: [
      tema('Personajes y hechos clave', tabla(['Hecho', 'Cuándo', 'Qué recordar'], [
        ['Grito de Dolores', '1810', 'Miguel Hidalgo y Costilla inicia la Independencia'],
        ['Segundo Imperio', '1864–1867', 'Maximiliano de Habsburgo, sostenido por tropas francesas'],
        ['Plan de la Noria', '1871', 'Porfirio Díaz contra la reelección de Juárez'],
        ['Plan de Tuxtepec', '1876', 'Díaz contra la reelección de Lerdo de Tejada'],
        ['Regeneración', 'desde 1900', 'Periódico opositor de los hermanos Flores Magón'],
        ['División del Norte', '1913–1915', 'Ejército revolucionario de Francisco Villa'],
        ['Expropiación petrolera', '1938', 'Lázaro Cárdenas; reparto de tierras e impulso al ejido'],
        ['Gobierno de López Mateos', '1958–1964', 'ISSSTE, CONASUPO y libro de texto gratuito'],
        ['Levantamiento en Chiapas', '1994', 'Ejército Zapatista de Liberación Nacional'],
        ['Alternancia', '2000', 'Gana Vicente Fox (PAN) tras más de 70 años de gobiernos del PRI']
      ])),
      p('La Constitución de 1917 recoge demandas revolucionarias: el artículo 3 (educación), el 27 (tierra y recursos de la nación) y el <b>123 (trabajo y derechos laborales)</b>.')
    ],
    historia_un: [tema('Hechos que ordenan la historia', tabla(['Hecho', 'Cuándo', 'Qué recordar'], [
      ['Escritura jeroglífica', 'desde c. 3200 a. C.', 'Civilización egipcia, en el valle del Nilo'],
      ['Reforma protestante', '1517', 'Martín Lutero y sus 95 tesis contra la venta de indulgencias'],
      ['Revolución Industrial', 'desde c. 1760', 'Gran Bretaña: nuevas máquinas, vapor, carbón y expansión de mercados'],
      ['Imperio de Napoleón', '1804–1815', 'Napoleón Bonaparte se corona emperador'],
      ['Congreso de Viena', '1814–1815', 'Restaurar monarquías y equilibrar el poder en Europa'],
      ['Manifiesto Comunista', '1848', 'Karl Marx y Friedrich Engels'],
      ['Fin de la Primera Guerra Mundial', '1918', 'Caen los imperios alemán, austrohúngaro, ruso y otomano; surgen países como Checoslovaquia'],
      ['Revolución rusa', '1917', 'Los bolcheviques, encabezados por Lenin, toman el poder'],
      ['Gran Depresión', '1929', 'Crisis económica mundial que empieza con la caída de la bolsa de Nueva York'],
      ['Independencia de la India', '1947', 'Mahatma Gandhi y la resistencia no violenta'],
      ['Revolución china', '1949', 'Triunfo comunista encabezado por Mao Zedong']
    ]))],
    geografia: [tema('Dinámica de la Tierra y población', lista([
      'La <b>rotación</b> (24 h) produce el día y la noche. La <b>traslación</b> (un año), junto con la inclinación del eje, produce las estaciones.',
      'El <b>Cinturón de Fuego del Pacífico</b> concentra sismos y volcanes: Chile, México, Estados Unidos, Japón, Indonesia, entre otros.',
      'La <b>selva alta perennifolia</b> crece en clima cálido húmedo con lluvias abundantes casi todo el año.',
      'El principal gas de efecto invernadero emitido por actividades humanas es el <b>dióxido de carbono</b> (CO₂), sobre todo al quemar combustibles fósiles.',
      '<b>Densidad de población</b>: habitantes por unidad de superficie (hab/km²).',
      'La <b>migración del campo a la ciudad</b> se debe sobre todo a la falta de empleo y de apoyos para producir, y a la búsqueda de servicios.'
    ]))],
    civica: [tema('El Congreso de la Unión', p('Es el Poder Legislativo federal y tiene dos cámaras: la <b>Cámara de Diputados</b> (500 integrantes, renovada cada 3 años) y el <b>Senado</b> (128 integrantes, cada 6 años). Juntas discuten y aprueban las leyes federales.'))],
    economia: [tema('Mercado, precios y actividad', lista([
      '<b>Ley de la demanda</b>: si el precio sube y lo demás no cambia, la cantidad demandada <b>disminuye</b>. <b>Ley de la oferta</b>: la cantidad ofrecida <b>aumenta</b>.',
      '<b>Inflación</b>: alza general y sostenida de precios; en México se mide con el <b>Índice Nacional de Precios al Consumidor (INPC)</b>. <b>Deflación</b>: la caída general y sostenida.',
      '<b>Recesión</b>: caída de la actividad económica durante varios meses.',
      '<b>Valor agregado</b>: lo que cada etapa productiva añade al valor de los insumos.',
      '<b>Ahorro</b>: la parte del ingreso que no se consume.',
      '<b>Remesas</b>: dinero que envían migrantes a sus familias.',
      '<b>Adam Smith</b> es el padre de la economía clásica; <b>John Maynard Keynes</b> defendió que el Estado estimule la demanda en las crisis.'
    ]))],
    derecho: [
      tema('La norma y la Constitución', lista([
        'La <b>Ley Suprema</b> es la Constitución, junto con las leyes del Congreso que emanan de ella y los tratados acordes (artículo 133).',
        'La parte <b>dogmática</b> reconoce derechos humanos; la <b>orgánica</b> organiza los poderes.',
        'La <b>soberanía</b> reside esencial y originariamente en el <b>pueblo</b> (artículo 39).',
        'Pueden <b>iniciar leyes federales</b>: el Presidente, diputados y senadores, los congresos locales y la ciudadanía con un número mínimo de firmas.',
        'Una ley se <b>publica</b> y entra en vigor en la fecha que señale. El <b>reglamento</b> que la detalla lo expide normalmente el Poder Ejecutivo.'
      ])),
      tema('Ramas y juicios', tabla(['Rama o figura', 'De qué trata'], [
        ['Derecho civil', 'Relaciones entre particulares; el daño se repara con indemnización'],
        ['Derecho mercantil', 'Actos de comercio y comerciantes'],
        ['Derecho fiscal', 'Contribuciones que se pagan al Estado'],
        ['Contrato', 'Acuerdo de voluntades que crea o transfiere derechos y obligaciones'],
        ['Actor o demandante', 'Quien inicia un juicio; enfrente está el demandado'],
        ['Denuncia o querella', 'Aviso a la autoridad sobre un posible delito; la querella la presenta la persona afectada']
      ]))
    ],
    administracion: [tema('Conceptos de empresa', tabla(['Concepto', 'Definición'], [
      ['Administración científica', 'Estudio de tiempos y métodos; su padre es Frederick W. Taylor'],
      ['Unidad de mando (Fayol)', 'Cada persona recibe órdenes de un solo jefe'],
      ['División del trabajo', 'Repartir tareas para ganar eficiencia por especialización'],
      ['Delegación', 'Asignar tareas y autoridad a un subordinado'],
      ['Liderazgo democrático o participativo', 'Consulta y toma en cuenta al equipo'],
      ['Objetivo SMART', 'Específico, medible, alcanzable, relevante y con plazo definido'],
      ['Reclutamiento y selección', 'Atraer candidatos y después elegir'],
      ['Cultura organizacional', 'Valores y prácticas que comparte la empresa'],
      ['Cliente interno', 'Persona o área que recibe el trabajo de otra'],
      ['Productividad', 'Lo producido entre los recursos empleados'],
      ['Punto de equilibrio', 'Ventas en las que ingresos y costos totales se igualan'],
      ['Activo', 'Lo que la empresa tiene: efectivo, inventario, equipo'],
      ['Estudio de mercado', 'Conocer clientes, competencia y demanda'],
      ['Pyme', 'Pequeña o mediana empresa']
    ]))],
    psicologia: [tema('Autores y conceptos', tabla(['Autor o concepto', 'Aportación'], [
      ['Wilhelm Wundt', 'Primer laboratorio de psicología experimental (1879)'],
      ['Sigmund Freud', 'Fundó el psicoanálisis: el inconsciente'],
      ['Iván Pávlov', 'Condicionamiento clásico (experimentos con perros)'],
      ['B. F. Skinner', 'Condicionamiento operante: refuerzos y castigos'],
      ['Jean Piaget', 'Etapas cognitivas: sensoriomotora, preoperacional, operaciones concretas y formales'],
      ['Albert Bandura', 'Aprendizaje por observación'],
      ['Howard Gardner', 'Inteligencias múltiples'],
      ['Carl Rogers', 'Humanismo: terapia centrada en la persona'],
      ['Motivación intrínseca', 'Nace del gusto por la actividad; la extrínseca, de premios externos'],
      ['Empatía', 'Comprender lo que siente otra persona']
    ]) + p('Los trastornos, como los de ansiedad, los evalúa un profesional de salud mental.'))],
    filosofia: [
      tema('Preguntas sobre disciplinas y argumentos', p('«Filosofía» significa <b>amor a la sabiduría</b>. La <b>epistemología</b> estudia el conocimiento, la <b>axiología</b> los valores, la <b>ética</b> la conducta, la <b>estética</b> lo bello y la <b>lógica</b> el razonamiento válido.') +
        p('Un <b>silogismo válido</b> saca la conclusión de dos premisas: <i>Todo A es B; x es A; por tanto x es B</i>. Es inválido concluir que x es A solo porque es B.')),
      tema('Quién dijo qué', tabla(['Filósofo', 'Idea u obra'], [
        ['Tales de Mileto', 'El agua es el principio de todo'],
        ['Protágoras', '«El hombre es la medida de todas las cosas»'],
        ['Estoicos', 'Aceptar con serenidad lo que no depende de nosotros'],
        ['Maquiavelo', '<i>El príncipe</i>'],
        ['René Descartes', '«Pienso, luego existo»'],
        ['Thomas Hobbes', '«El hombre es un lobo para el hombre»: justifica un poder soberano fuerte'],
        ['J.-J. Rousseau', 'Contrato social y voluntad general'],
        ['Immanuel Kant', 'Imperativo categórico'],
        ['Auguste Comte', 'Fundador del positivismo'],
        ['Friedrich Nietzsche', '<i>Así habló Zaratustra</i>'],
        ['Simone de Beauvoir', '<i>El segundo sexo</i>']
      ]))
    ],
    literatura: [
      tema('Autores y obras que se preguntan', tabla(['Autor', 'Obra'], [
        ['Miguel de Cervantes', '<i>Don Quijote de la Mancha</i>'], ['William Shakespeare', '<i>Hamlet</i>'],
        ['Gustavo Adolfo Bécquer', '<i>Rimas y leyendas</i> (Romanticismo español)'], ['Pablo Neruda', '<i>Veinte poemas de amor y una canción desesperada</i>'],
        ['Octavio Paz', '<i>El laberinto de la soledad</i>'], ['Rodolfo Usigli', '<i>El gesticulador</i> (teatro)'],
        ['Jaime Sabines', '«Los amorosos» (poeta chiapaneco)'], ['Elena Garro', '<i>Los recuerdos del porvenir</i>'],
        ['Carlos Fuentes', '<i>Aura</i>'], ['Jorge Luis Borges', '<i>Ficciones</i>'], ['Julio Cortázar', '<i>Rayuela</i>']
      ]) + p('El <b>boom latinoamericano</b> (década de 1960) dio proyección mundial a la novela del continente: Cortázar, Fuentes, García Márquez y Vargas Llosa.')),
      tema('Figuras y relatos', p('<b>Anáfora</b>: repetir palabras al inicio de versos o frases. El <b>mito</b> explica orígenes con dioses o seres sobrenaturales; la <b>leyenda</b> parte de un lugar o personaje que se presenta como real.'))
    ],
    arte: [tema('Obras, composición y dibujo', lista([
      '<b>Leonardo da Vinci</b> pintó <i>La Gioconda</i>. <b>Diego Rivera</b> pintó <i>La epopeya del pueblo mexicano</i> en Palacio Nacional.',
      'La Grecia antigua creó los órdenes <b>dórico, jónico y corintio</b>.',
      '<b>Textura</b>: cualidad táctil o visual de una superficie.',
      '<b>Regla de los tercios</b>: dividir la imagen en 3 × 3 y colocar lo importante en las líneas o sus cruces.',
      '<b>Escala</b> 2:1 es ampliar al doble; 1:2 es reducir a la mitad.',
      'La <b>línea de cota</b> indica una medida en un dibujo técnico.'
    ]))],
    ingles: [
      tema('Los tiempos que más salen', tabla(['Tiempo', 'Uso', 'Ejemplo'], [
        ['Present simple', 'Hábitos. He/she/it lleva -s; negación con doesn’t', 'She <u>walks</u> home. He <u>doesn’t</u> smoke.'],
        ['Present continuous', 'Lo que pasa ahora: am/is/are + -ing', 'Look! It <u>is snowing</u>.'],
        ['Past simple', 'Terminado. Irregulares: buy → bought, ring → rang, go → went', 'I <u>bought</u> it.'],
        ['Past continuous', 'Acción en curso interrumpida: was/were + -ing', 'They <u>were having</u> lunch when I arrived.'],
        ['Present perfect', 'Con already, yet, ever, never', 'I have <u>already</u> eaten.'],
        ['Will', 'Decisión del momento o predicción', 'I think I <u>will</u> call her.'],
        ['Second conditional', 'Situación imaginaria: if + pasado, would + verbo', 'If I had wings, I <u>would fly</u>.']
      ])),
      tema('Modales, comparativos y pronombres', lista([
        '<b>must</b> = obligación; <b>mustn’t</b> = prohibido; <b>should</b> = consejo; <b>can</b> = poder o saber hacer.',
        'Comparativo: easy → <b>easier than</b>. Superlativo: high → <b>the highest</b>. Con adverbios largos: <b>more carefully</b>.',
        'El adverbio describe al verbo: good (adjetivo) → <b>well</b> (adverbio).',
        'Relativos: <b>who</b> (personas), <b>which</b> (cosas), <b>whose</b> (posesión), <b>where</b> (lugar).',
        'Posesivos: my/your son adjetivos; <b>mine, yours, hers</b> van solos.',
        'Después de <i>look forward to, enjoy, finish</i> va el verbo con <b>-ing</b>.'
      ])),
      tema('Vocabulario útil', tabla(['Inglés', 'Español'], [
        ['early / late', 'temprano / tarde'], ['cheap / expensive', 'barato / caro'], ['rapid = fast', 'rápido'], ['borrow / lend', 'pedir prestado / prestar'],
        ['save water', 'ahorrar agua'], ['turn off / turn on', 'apagar / encender'], ['closed on Sundays', 'cerrado los domingos'], ['wear a helmet', 'usar casco']
      ]))
    ]
  };

  // Apunte de «Ideas clave» que abre cada capítulo.
  const claves = {
    lectura: ['Lee primero la pregunta y después el texto', 'La respuesta se apoya en lo que dice el texto, no en lo que ya sabías', 'Idea principal: lo que todo el texto quiere decir'],
    redaccion: ['El sujeto concuerda con el verbo', 'La mejor redacción es clara y sin palabras de más', 'Lo/la: directo · le: indirecto'],
    vocabulario: ['Di la relación de la analogía en una oración', 'Sinónimo: mismo sentido · antónimo: contrario', 'Ante una palabra rara, mira sus raíces'],
    razonamiento: ['En una serie, resta términos seguidos', 'Escribe la ecuación antes de calcular', 'Comprueba con los datos del enunciado'],
    blandas: ['Primero escucha y entiende el problema', 'Comunica con claridad y respeto', 'La opción honesta y responsable suele ser la correcta'],
    abstracto: ['Revisa forma, tamaño, color, giro y número', 'En matrices, compara filas y columnas', 'Descarta opciones que rompan un solo rasgo'],
    aritmetica: ['Paréntesis, potencias, ×÷, +−', 'MCM para coincidir, MCD para repartir', 'El 15 % es multiplicar por 0.15'],
    algebra: ['Lo que haces de un lado, hazlo del otro', 'a² − b² = (a − b)(a + b)', 'Al multiplicar por negativo, la desigualdad se voltea'],
    geometria: ['Los ángulos de un triángulo suman 180°', 'a² + b² = c² solo en triángulo rectángulo', 'Área en unidades², volumen en unidades³'],
    trigonometria: ['SOH · CAH · TOA', '180° = π radianes', 'sen² θ + cos² θ = 1'],
    analitica: ['Pendiente = cambio en y entre cambio en x', 'Circunferencia: (x − h)² + (y − k)² = r²', 'Dibuja los puntos antes de calcular'],
    calculo: ['Derivada = pendiente o rapidez de cambio', 'En un máximo o mínimo, f′(x) = 0', 'La integral deshace la derivada'],
    probabilidad: ['Probabilidad = favorables entre posibles', 'Ordena los datos antes de la mediana', 'Si el orden importa, son permutaciones'],
    financieras: ['Simple: I = C·i·t', 'Compuesto: M = C(1 + i)ⁿ', 'IVA en México: 16 % general'],
    fisica: ['Anota datos y unidades antes de la fórmula', 'F = m·a', 'La energía se transforma, no se pierde'],
    quimica: ['Protones = número atómico', 'pH menor que 7: ácido', 'Balancea contando átomo por átomo'],
    biologia: ['La célula es la unidad de la vida', 'Mitosis: 2 iguales · meiosis: 4 distintas', 'Antibióticos contra bacterias, no virus'],
    salud: ['Prevenir: primaria, secundaria, terciaria', 'Signo se mide; síntoma se siente', 'Lavarse las manos salva vidas'],
    historia_mx: ['Ordena por etapas: Conquista, Virreinato, Independencia', '1810 · 1857 · 1910 · 1917', 'Asocia cada plan con quien lo proclamó'],
    historia_un: ['1789 Francia · 1914 y 1939 las guerras', 'Causa, hecho y consecuencia', 'Guerra Fría: 1947–1991'],
    geografia: ['Latitud: norte-sur · longitud: este-oeste', '15° de longitud = 1 hora', 'Rotación: día y noche · traslación: estaciones'],
    civica: ['Tres poderes: Ejecutivo, Legislativo, Judicial', 'Derechos con obligaciones', 'El Congreso tiene dos cámaras'],
    economia: ['Sube el precio: baja la demanda, sube la oferta', 'INPC mide la inflación', 'PIB: valor de lo producido en un año'],
    derecho: ['La Constitución está arriba', 'Actor demanda; demandado responde', 'Contrato: acuerdo de voluntades'],
    administracion: ['Planear, organizar, dirigir, controlar', 'Taylor: tiempos · Fayol: principios', 'SMART: objetivo con plazo'],
    psicologia: ['Asocia autor con experimento', 'Pávlov: clásico · Skinner: operante', 'Piaget: cuatro etapas'],
    filosofia: ['Cada disciplina tiene su pregunta', 'Asocia autor, frase y obra', 'En lógica importa la forma del argumento'],
    literatura: ['Lírica, narrativa y dramática', 'Asocia autor, obra y movimiento', 'Metáfora compara sin «como»'],
    arte: ['Elementos: punto, línea, forma, color, textura', 'Escala 2:1 amplía; 1:2 reduce', 'Primarios: rojo, amarillo y azul (en pintura)'],
    ingles: ['He, she, it: verbo con -s', 'Ayer: pasado · ahora: -ing', 'Lee la oración completa antes de elegir']
  };

  Object.keys(extra).forEach((m) => { if (EA.teoria[m]) EA.teoria[m].html += extra[m].join(''); });
  Object.keys(claves).forEach((m) => { if (EA.teoria[m]) EA.teoria[m].claves = claves[m]; });
})();
