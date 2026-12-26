/* Ampliación de historia, geografía, civismo, carreras sociales y humanidades. Texto y reactivos originales. */
(function () {
  'use strict';
  const F = window.EA.fondo;

  F('historia_mx', {
    intro: 'Se pregunta desde las culturas mesoamericanas hasta el México actual. El temario del IPN agrupa: identidad nacional (Mesoamérica, Conquista, Virreinato, Independencia), formación del Estado (Reforma, Imperio, Porfiriato), Revolución, Estado benefactor (1940-1982) y neoliberalismo. Importan más las causas, las consecuencias y el orden que las fechas sueltas.',
    tipos: [
      ['Ordenar cronológicamente', 'Ten fijos los siglos de cada etapa; luego ordena dentro de ella.'],
      ['Causa o consecuencia', 'Pregúntate qué problema resolvía o provocó ese hecho.'],
      ['Relacionar personaje, plan o documento', 'Cada plan tiene autor, año y demanda principal.'],
      ['Interpretar un fragmento', 'Identifica de qué proyecto habla: liberal, conservador, revolucionario…'],
      ['Identificar el periodo', 'Busca la palabra clave: encomienda, desamortización, ejido, privatización.']
    ],
    fondo: `
<h3>Causa y consecuencia de cada etapa</h3>
<table><thead><tr><th>Etapa</th><th>Por qué ocurrió</th><th>Qué dejó</th></tr></thead><tbody>
<tr><td class="izq">Independencia</td><td class="izq">Desigualdad, reformas borbónicas, ideas ilustradas y la crisis de España en 1808</td><td class="izq">Un país independiente, endeudado y dividido</td></tr>
<tr><td class="izq">Reforma</td><td class="izq">Disputa por el poder de la Iglesia y los fueros</td><td class="izq">Separación Iglesia-Estado y triunfo liberal</td></tr>
<tr><td class="izq">Porfiriato</td><td class="izq">Cansancio tras décadas de guerra</td><td class="izq">Ferrocarriles e inversión, con concentración de la tierra</td></tr>
<tr><td class="izq">Revolución</td><td class="izq">Reelección, desigualdad agraria y laboral</td><td class="izq">Constitución de 1917 y nuevo régimen</td></tr>
<tr><td class="izq">Milagro mexicano</td><td class="izq">Segunda Guerra Mundial y sustitución de importaciones</td><td class="izq">Industria y ciudades, con rezago rural</td></tr>
<tr><td class="izq">Giro neoliberal</td><td class="izq">Crisis de deuda de 1982</td><td class="izq">Privatizaciones y apertura comercial</td></tr>
</tbody></table>`,
    modelos: [
      ['¿Cuál fue el orden correcto?',
        ['Independencia, Reforma, Porfiriato, Revolución', 'Reforma, Independencia, Porfiriato, Revolución', 'Independencia, Porfiriato, Reforma, Revolución', 'Porfiriato, Reforma, Independencia, Revolución', 'Independencia, Reforma, Revolución, Porfiriato'],
        'Independencia (1810-1821), Reforma (desde 1855), Porfiriato (1876-1911) y Revolución (1910).'],
      ['La restitución de tierras a los pueblos fue la demanda central del plan de:',
        ['Ayala', 'San Luis', 'Guadalupe', 'Iguala', 'Ayutla'],
        'Zapata lo proclamó en 1911 al considerar que Madero no cumplía en materia agraria.'],
      ['El «desarrollo estabilizador» se caracterizó por:',
        ['crecimiento con inflación baja y apoyo del Estado a la industria.', 'la venta masiva de empresas públicas.', 'el reparto de tierras como única política.', 'la apertura comercial total.', 'el abandono de la industrialización.'],
        'Corresponde a las décadas de 1950 y 1960. Privatización y apertura son rasgos posteriores a 1982.']
    ],
    trampas: [
      'Confundir la Guerra de Independencia con la de Reforma o la Revolución.',
      'Atribuir la expropiación petrolera a otro presidente que no sea Lázaro Cárdenas.',
      'Mezclar liberales (federalismo, Estado laico) con conservadores (centralismo, Iglesia).'
    ],
    dominar: [
      'Recitar las etapas en orden con una causa y una consecuencia de cada una.',
      'Asociar plan, autor y demanda.',
      'Explicar qué cambió en 1982.'
    ]
  });

  F('historia_un', {
    intro: 'Predomina la época moderna y contemporánea: revoluciones, imperialismo, las dos guerras mundiales, Guerra Fría y globalización. Se pide relacionar procesos y reconocer ideas políticas.',
    tipos: [
      ['Causas de un conflicto', 'Distingue causa de fondo y detonante.'],
      ['Ideologías', 'Define en una frase liberalismo, socialismo, nacionalismo y fascismo.'],
      ['Ordenar procesos', 'Ubica cada siglo antes que cada año.'],
      ['Consecuencias', 'Mapas nuevos, organismos, potencias que surgen.']
    ],
    fondo: `
<h3>Causa y consecuencia de los grandes procesos</h3>
<table><thead><tr><th>Proceso</th><th>Causas</th><th>Consecuencias</th></tr></thead><tbody>
<tr><td class="izq">Revolución francesa</td><td class="izq">Crisis fiscal, privilegios e ideas ilustradas</td><td class="izq">Fin del Antiguo Régimen; derechos del ciudadano</td></tr>
<tr><td class="izq">Primera Guerra</td><td class="izq">Militarismo, alianzas, imperialismo y nacionalismo</td><td class="izq">Caída de imperios y Sociedad de Naciones</td></tr>
<tr><td class="izq">Segunda Guerra</td><td class="izq">Resentimiento por Versalles, crisis de 1929 y totalitarismos</td><td class="izq">ONU y dos superpotencias</td></tr>
<tr><td class="izq">Guerra Fría</td><td class="izq">Rivalidad entre capitalismo y socialismo</td><td class="izq">Carrera armamentista y guerras en terceros países</td></tr>
</tbody></table>`,
    modelos: [
      ['El detonante de la Primera Guerra Mundial fue:',
        ['el asesinato del archiduque Francisco Fernando.', 'la invasión de Polonia.', 'el ataque a Pearl Harbor.', 'la caída del muro de Berlín.', 'la crisis de 1929.'],
        'Las demás pertenecen a otros procesos; la invasión de Polonia inicia la Segunda.'],
      ['Un rasgo de la Revolución industrial fue:',
        ['la producción con máquinas en fábricas.', 'el regreso al trabajo artesanal.', 'la desaparición de las ciudades.', 'el fin del comercio internacional.', 'el predominio del feudalismo.'],
        'Mecanización, fábricas y crecimiento urbano la definen.'],
      ['La Guerra Fría se llamó así porque:',
        ['las dos potencias no se combatieron de forma directa.', 'se libró en zonas polares.', 'no hubo ningún conflicto armado.', 'duró solo un invierno.', 'fue exclusivamente comercial.'],
        'Sí hubo guerras, pero en terceros países.']
    ],
    trampas: [
      'Mezclar causas de la Primera y la Segunda Guerra.',
      'Confundir Revolución francesa (1789) con rusa (1917).',
      'Creer que la ONU surgió después de la Primera Guerra: fue la Sociedad de Naciones.'
    ],
    dominar: [
      'Explicar cada guerra con causas, bandos y resultado.',
      'Relacionar ilustración con las revoluciones.',
      'Ordenar de memoria la tabla anterior.'
    ]
  });

  F('geografia', {
    intro: 'Combina geografía física (relieve, climas, placas), humana (población, ciudades, migración), económica y mapas. Suele apoyarse en un mapa, una gráfica o una pirámide de población.',
    tipos: [
      ['Coordenadas y husos', 'Latitud norte-sur desde el ecuador; longitud este-oeste desde Greenwich.'],
      ['Placas y fenómenos', 'Sismos y volcanes se concentran en los límites de placas.'],
      ['Climas', 'Latitud, altitud, cercanía al mar y corrientes.'],
      ['Población', 'Forma de la pirámide, natalidad, mortalidad y migración.'],
      ['Actividades económicas', 'Primarias (extraen), secundarias (transforman), terciarias (servicios).']
    ],
    fondo: `
<h3>Las placas de México</h3>
<p>Norteamericana, del Pacífico, de Cocos, del Caribe y de Rivera. La subducción de la placa de Cocos bajo la Norteamericana explica buena parte de los sismos del sur.</p>
<h3>Pirámides de población</h3>
<p>Base ancha: población joven y natalidad alta. Base angosta y parte alta ancha: envejecimiento. Un hueco en ciertas edades suele señalar migración o una crisis.</p>`,
    modelos: [
      ['Las estaciones del año se deben a:',
        ['la inclinación del eje terrestre durante la traslación.', 'la rotación de la Tierra.', 'la distancia a la Luna.', 'las mareas.', 'que la Tierra se acerca al Sol en verano.'],
        'La inclinación cambia el ángulo y las horas de luz en cada hemisferio; por eso las estaciones son opuestas entre norte y sur.'],
      ['Si en una ciudad son las 12:00 y otra está 30° al este, en la segunda son aproximadamente:',
        ['las 14:00', 'las 10:00', 'las 12:30', 'las 15:00', 'las 09:00'],
        'Cada 15° es una hora; hacia el este se adelanta. (Sin considerar horarios oficiales.)'],
      ['La industria automotriz pertenece al sector:',
        ['secundario', 'primario', 'terciario', 'agropecuario', 'extractivo'],
        'Transforma materias primas en productos.']
    ],
    trampas: [
      'Confundir latitud con longitud.',
      'Creer que el verano ocurre por cercanía al Sol.',
      'Confundir clima (promedio de años) con tiempo (estado del día).'
    ],
    dominar: [
      'Ubicar un punto por coordenadas.',
      'Relacionar placas con sismos y volcanes.',
      'Leer una pirámide de población.'
    ]
  });

  F('civica', {
    intro: 'Formación cívica y política pregunta por la Constitución, los poderes, los derechos humanos, la democracia y la participación ciudadana; el temario del IPN incluye la estructura del Estado mexicano y el papel del ciudadano.',
    tipos: [
      ['Qué poder o institución', 'Legislar, ejecutar o juzgar.'],
      ['Caso de derechos', 'Identifica el derecho afectado y a quién acudir.'],
      ['Valores democráticos', 'Pluralidad, legalidad, tolerancia, rendición de cuentas.'],
      ['Mecanismos de participación', 'Voto, consulta, revocación, organizaciones.']
    ],
    fondo: `
<h3>Ideas que se confunden</h3>
<p><b>Estado:</b> población, territorio, gobierno y soberanía juntos. <b>Gobierno:</b> quienes lo administran en un periodo. <b>Nación:</b> comunidad con identidad e historia compartidas. Los derechos humanos son universales, inalienables, indivisibles y progresivos.</p>`,
    modelos: [
      ['¿Qué poder crea y modifica las leyes federales?',
        ['Legislativo', 'Ejecutivo', 'Judicial', 'Municipal', 'Electoral'],
        'Corresponde al Congreso de la Unión.'],
      ['Una autoridad detiene a una persona sin orden ni motivo. El medio judicial para protegerla es:',
        ['el juicio de amparo.', 'un plebiscito.', 'una iniciativa de ley.', 'la revocación de mandato.', 'una consulta popular.'],
        'El amparo defiende derechos frente a actos de autoridad; los demás son mecanismos políticos.'],
      ['Que un gobierno explique y justifique en qué gasta se llama:',
        ['rendición de cuentas.', 'soberanía.', 'federalismo.', 'sufragio.', 'laicidad.'],
        'Es un principio democrático ligado a la transparencia.']
    ],
    trampas: [
      'Confundir Estado, gobierno y nación.',
      'Pensar que un derecho se pierde por incumplir una obligación.',
      'Atribuir sentencias a una comisión de derechos humanos.'
    ],
    dominar: [
      'Explicar la división de poderes.',
      'Reconocer qué derecho se vulnera en un caso.',
      'Nombrar formas de participación.'
    ]
  });

  F('economia', {
    intro: 'Para áreas económico-administrativas y en el bloque socioeconómico del IPN: conceptos básicos, oferta y demanda, variables (inflación, PIB, desempleo), modelos económicos de México y globalización.',
    tipos: [
      ['Oferta y demanda', 'Distingue moverse sobre la curva (cambia el precio) de desplazarla (cambia otra cosa).'],
      ['Indicadores', 'Sabe qué mide cada uno.'],
      ['Modelos', 'Proteccionismo frente a apertura; Estado interventor frente a mercado.'],
      ['Caso', 'Identifica quién compra, quién vende y qué cambió.']
    ],
    fondo: `
<h3>Quién hace qué</h3>
<p>El <b>Banco de México</b> conduce la política monetaria; la <b>Secretaría de Hacienda</b>, la fiscal; el <b>INEGI</b> produce las estadísticas. La balanza comercial son exportaciones menos importaciones.</p>`,
    modelos: [
      ['Si sube mucho el precio del café y todo lo demás permanece igual, se espera que:',
        ['disminuya la cantidad demandada.', 'aumente la cantidad demandada.', 'desaparezca la oferta.', 'no cambie nada.', 'baje el precio del azúcar obligatoriamente.'],
        'Ley de la demanda: relación inversa entre precio y cantidad.'],
      ['¿Qué institución conduce la política monetaria en México?',
        ['Banco de México', 'INEGI', 'Secretaría de Economía', 'Profeco', 'Cámara de Diputados'],
        'Es el banco central autónomo.'],
      ['Estudias en lugar de trabajar una tarde por $300. Esos $300 son tu:',
        ['costo de oportunidad.', 'costo fijo.', 'inflación.', 'excedente.', 'ingreso nacional.'],
        'Es el valor de la mejor alternativa que dejas.']
    ],
    trampas: [
      'Confundir que suban algunos precios con inflación general.',
      'Mezclar política fiscal con monetaria.',
      'Sumar al PIB bienes intermedios.'
    ],
    dominar: [
      'Predecir el efecto en el precio al cambiar oferta o demanda.',
      'Definir PIB, inflación y desempleo.',
      'Distinguir los modelos económicos de México desde 1940.'
    ]
  });

  F('derecho', {
    intro: 'Aparece como módulo para carreras jurídicas. Pide nociones: norma, fuentes, ramas, jerarquía, personas, obligaciones y procesos. No se espera que seas abogado, sino que distingas conceptos.',
    tipos: [
      ['Clasificar una norma', 'Jurídica, moral, religiosa o de trato social.'],
      ['Ubicar la rama', 'Público, privado o social.'],
      ['Jerarquía', 'Qué prevalece sobre qué.'],
      ['Caso breve', 'Identifica las partes, el hecho y la materia.']
    ],
    fondo: `
<h3>Atributos de la persona</h3>
<p>Nombre, domicilio, estado civil (solo en personas físicas), patrimonio, nacionalidad y capacidad.</p>`,
    modelos: [
      ['La característica que permite exigir por la fuerza el cumplimiento de una norma es la:',
        ['coercibilidad.', 'autonomía.', 'interioridad.', 'unilateralidad.', 'voluntariedad.'],
        'Es propia de la norma jurídica.'],
      ['Un despido injustificado corresponde al derecho:',
        ['laboral.', 'mercantil.', 'penal.', 'civil.', 'fiscal.'],
        'Regula la relación entre patrón y trabajador.'],
      ['Una empresa constituida legalmente es una persona:',
        ['moral.', 'física.', 'incapaz.', 'natural.', 'menor.'],
        'Las agrupaciones con reconocimiento jurídico son personas morales.']
    ],
    trampas: [
      'Confundir persona moral con «persona con moral».',
      'Poner un reglamento por encima de una ley.',
      'Mezclar capacidad de goce con de ejercicio.'
    ],
    dominar: [
      'Comparar norma jurídica y moral.',
      'Clasificar ramas con un ejemplo.',
      'Ordenar la jerarquía normativa.'
    ]
  });

  F('administracion', {
    intro: 'Para carreras económico-administrativas. Se preguntan el proceso administrativo, tipos de organización, áreas de la empresa, autores clásicos y nociones de contabilidad.',
    tipos: [
      ['Identificar la etapa', '¿Se está planeando, organizando, dirigiendo o controlando?'],
      ['Autor y aportación', 'Taylor: tiempos y movimientos; Fayol: funciones y principios; Weber: burocracia; Mayo: relaciones humanas.'],
      ['Área funcional', 'Mercadotecnia, finanzas, recursos humanos, producción.'],
      ['Cuenta contable', 'Activo, pasivo o capital.']
    ],
    fondo: `
<h3>Clasificar cuentas</h3>
<table><thead><tr><th>Activo (se tiene o te deben)</th><th>Pasivo (se debe)</th><th>Capital (de los dueños)</th></tr></thead><tbody>
<tr><td class="izq">Caja y bancos</td><td class="izq">Proveedores</td><td class="izq">Capital social</td></tr>
<tr><td class="izq">Clientes</td><td class="izq">Préstamos por pagar</td><td class="izq">Utilidades acumuladas</td></tr>
<tr><td class="izq">Inventario y equipo</td><td class="izq">Impuestos por pagar</td><td class="izq">Aportaciones</td></tr>
</tbody></table>`,
    modelos: [
      ['Comparar las ventas reales con las presupuestadas pertenece a la etapa de:',
        ['control.', 'planeación.', 'organización.', 'dirección.', 'integración.'],
        'Medir resultados contra lo planeado es controlar.'],
      ['En un análisis FODA, un competidor nuevo es una:',
        ['amenaza.', 'debilidad.', 'fortaleza.', 'oportunidad.', 'misión.'],
        'Es externo y desfavorable.'],
      ['Con activo de $80,000 y pasivo de $30,000, el capital es:',
        ['$50,000', '$110,000', '$30,000', '$80,000', '$24,000'],
        'Capital = activo − pasivo.']
    ],
    trampas: [
      'Confundir debilidad (interna) con amenaza (externa).',
      'Intercambiar misión y visión.',
      'Registrar una deuda como activo.'
    ],
    dominar: [
      'Explicar las cuatro etapas con un negocio propio.',
      'Asociar autores y aportaciones.',
      'Usar la ecuación contable.'
    ]
  });

  F('psicologia', {
    intro: 'Módulo para carreras del área social y de la salud: corrientes, procesos psicológicos (percepción, aprendizaje, memoria, motivación, emoción), desarrollo y métodos.',
    tipos: [
      ['Corriente y autor', 'Asocia cada corriente con su objeto de estudio.'],
      ['Tipo de aprendizaje', 'Clásico, operante u observacional.'],
      ['Proceso implicado', 'Atención, memoria, percepción…'],
      ['Método', 'Experimental, observación, encuesta, estudio de caso.']
    ],
    fondo: `
<h3>Refuerzo y castigo en un cuadro</h3>
<table><thead><tr><th></th><th>Se agrega algo</th><th>Se quita algo</th></tr></thead><tbody>
<tr><td class="izq"><b>Aumenta la conducta</b></td><td class="izq">Refuerzo positivo (un premio)</td><td class="izq">Refuerzo negativo (cesa una molestia)</td></tr>
<tr><td class="izq"><b>Disminuye la conducta</b></td><td class="izq">Castigo positivo (una tarea extra)</td><td class="izq">Castigo negativo (quitar el celular)</td></tr>
</tbody></table><p>Edades aproximadas de Piaget: sensoriomotora 0-2, preoperacional 2-7, operaciones concretas 7-11 y formales desde los 11 o 12.</p>`,
    modelos: [
      ['Un perro saliva al oír una campana que antes acompañaba a la comida. Es condicionamiento:',
        ['clásico.', 'operante.', 'observacional.', 'cognitivo.', 'por ensayo y error.'],
        'La respuesta se asocia a un estímulo que antes era neutro.'],
      ['Ponerse el cinturón para que deje de sonar la alarma es un ejemplo de:',
        ['refuerzo negativo.', 'castigo positivo.', 'refuerzo positivo.', 'castigo negativo.', 'extinción.'],
        'La conducta aumenta porque quita algo molesto.'],
      ['La autorrealización está en la cima de la jerarquía de:',
        ['Maslow.', 'Freud.', 'Skinner.', 'Pávlov.', 'Watson.'],
        'Es la pirámide de necesidades del humanismo.']
    ],
    trampas: [
      'Creer que «refuerzo negativo» es castigo.',
      'Atribuir Pávlov al condicionamiento operante.',
      'Confundir sensación con percepción.'
    ],
    dominar: [
      'Comparar las corrientes.',
      'Distinguir refuerzo y castigo.',
      'Ordenar las etapas de Piaget.'
    ]
  });

  F('filosofia', {
    intro: 'Pide reconocer las disciplinas filosóficas, ideas de autores principales y aplicar lógica básica: premisas, conclusiones y falacias.',
    tipos: [
      ['Disciplina', '¿Pregunta por el bien, la verdad, la belleza, el ser o el razonamiento?'],
      ['Autor e idea', 'Una frase por autor.'],
      ['Validez de un argumento', 'Si las premisas fueran ciertas, ¿la conclusión se sigue?'],
      ['Falacia', 'Identifica el truco.']
    ],
    fondo: `
<h3>Válido no es lo mismo que verdadero</h3>
<p>Un argumento es <b>válido</b> si la conclusión se sigue de las premisas, aunque estas sean falsas; es <b>sólido</b> si además las premisas son verdaderas. Para revisarlo, cambia el tema por letras: si la forma falla con otro ejemplo, no es válido.</p>`,
    modelos: [
      ['«No le creas sobre el clima: viste muy mal». Es una falacia:',
        ['ad hominem.', 'de falsa causa.', 'de generalización apresurada.', 'de falso dilema.', 'de autoridad.'],
        'Ataca a la persona y no su argumento.'],
      ['«Todos los metales conducen electricidad. El cobre es metal. Por lo tanto, el cobre conduce electricidad». Es un razonamiento:',
        ['deductivo.', 'inductivo.', 'por analogía.', 'falaz.', 'estadístico.'],
        'Va de lo general a lo particular y la conclusión se sigue necesariamente.'],
      ['La disciplina que estudia qué es conocer y cuándo una creencia está justificada es la:',
        ['epistemología.', 'ética.', 'estética.', 'lógica.', 'política.'],
        'También llamada teoría del conocimiento.']
    ],
    trampas: [
      'Confundir argumento válido con conclusión verdadera.',
      'Intercambiar racionalismo y empirismo.',
      'Mezclar ética (reflexión) con moral (costumbres).'
    ],
    dominar: [
      'Nombrar la idea principal de cada autor.',
      'Separar premisas y conclusión.',
      'Detectar las falacias de la lista.'
    ]
  });

  F('literatura', {
    intro: 'Pregunta géneros, figuras retóricas, corrientes, autores representativos y análisis de fragmentos. Muchas veces el fragmento basta para contestar.',
    tipos: [
      ['Figura retórica', 'Define qué operación hace el lenguaje.'],
      ['Género y subgénero', 'Narra, canta emociones o representa en escena.'],
      ['Corriente', 'Busca rasgos: razón, sentimiento, realidad, sueño.'],
      ['Autor y obra', 'Memoriza parejas principales.']
    ],
    fondo: `
<h3>Analizar un fragmento en cuatro preguntas</h3>
<ol><li>¿Narra, expresa una emoción o es diálogo para representarse? (género)</li><li>¿Quién habla y desde dónde? (narrador o voz poética)</li><li>¿Qué imagen o figura domina?</li><li>¿Qué actitud tiene ante el mundo: idealiza, retrata, experimenta? (corriente)</li></ol>`,
    modelos: [
      ['«Tus ojos son dos luceros». La figura es:',
        ['metáfora.', 'símil.', 'hipérbole.', 'aliteración.', 'ironía.'],
        'Identifica ojos con luceros sin «como»; si lo dijera, sería símil.'],
      ['La exaltación del sentimiento y la libertad del individuo caracterizan al:',
        ['Romanticismo.', 'Neoclasicismo.', 'Realismo.', 'Barroco.', 'Naturalismo.'],
        'Reacciona contra la razón y las reglas neoclásicas.'],
      ['¿Quién escribió <i>Pedro Páramo</i>?',
        ['Juan Rulfo', 'Carlos Fuentes', 'Mariano Azuela', 'Octavio Paz', 'Juan José Arreola'],
        'Publicada en 1955, es referencia central de la narrativa mexicana.']
    ],
    trampas: [
      'Confundir autor con narrador o voz poética.',
      'Mezclar Modernismo hispanoamericano con vanguardias.',
      'Llamar novela a un ensayo.'
    ],
    dominar: [
      'Reconocer ocho figuras retóricas.',
      'Ordenar las corrientes.',
      'Analizar un fragmento: quién habla, qué pasa, con qué recursos.'
    ]
  });

  F('arte', {
    intro: 'Aparece en áreas de diseño, artes y humanidades: periodos, estilos, obras y lenguaje visual. La UAM de Ciencias y Artes para el Diseño incluye contexto histórico y diseño.',
    tipos: [
      ['Identificar un estilo', 'Fíjate en forma, color, espacio y tema.'],
      ['Ubicar en el tiempo', 'Ordena los periodos.'],
      ['Elemento de composición', 'Línea, color, equilibrio, proporción.'],
      ['Relación arte-sociedad', '¿Qué contexto explica la obra?']
    ],
    fondo: `
<h3>Color de luz y color de pigmento</h3>
<p>En pantallas y focos (luz) los primarios son rojo, verde y azul, y juntos dan blanco. En imprenta (pigmento) son cian, magenta y amarillo, y juntos se acercan al negro.</p>`,
    modelos: [
      ['La perspectiva lineal se sistematizó en el:',
        ['Renacimiento.', 'Románico.', 'Impresionismo.', 'Surrealismo.', 'Paleolítico.'],
        'Artistas y arquitectos del siglo XV la desarrollaron.'],
      ['¿Qué pintor pertenece al muralismo mexicano?',
        ['David Alfaro Siqueiros', 'Claude Monet', 'Salvador Dalí', 'Caravaggio', 'Johannes Vermeer'],
        'Junto con Rivera y Orozco.'],
      ['En el círculo cromático tradicional, el complementario del rojo es:',
        ['verde.', 'naranja.', 'violeta.', 'amarillo.', 'azul.'],
        'Es el opuesto: mezcla de los otros dos primarios.']
    ],
    trampas: [
      'Confundir barroco con neoclásico.',
      'Mezclar colores de luz con de pigmento.',
      'Atribuir obras por tema y no por estilo.'
    ],
    dominar: [
      'Ordenar los periodos con un rasgo cada uno.',
      'Nombrar los tres grandes muralistas.',
      'Describir una composición con vocabulario visual.'
    ]
  });
})();
