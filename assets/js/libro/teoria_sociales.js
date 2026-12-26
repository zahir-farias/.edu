/* Capítulos de ciencias sociales y humanidades. Texto original de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;
  EA.teoria = EA.teoria || {};
  const T = (clave, titulo, html) => { EA.teoria[clave] = { titulo, html }; };
  const F = EA.fig;
  const fig = (svg, pie) => '<div class="figura">' + svg + (pie ? '<p class="pie">' + pie + '</p>' : '') + '</div>';

  T('historia_mx', 'Historia de México', `
${fig(F.lineaTiempo([{ a: '1521', t: 'Caída de Tenochtitlan' }, { a: '1810', t: 'Independencia' }, { a: '1857', t: 'Constitución liberal' }, { a: '1910', t: 'Revolución' }, { a: '1938', t: 'Expropiación' }]))}
<h3>Mesoamérica y Conquista</h3>
<p>Horizontes: Preclásico (olmecas), Clásico (Teotihuacan, mayas, Monte Albán) y Posclásico (toltecas, mexicas). En 1521 cae Tenochtitlan ante españoles y aliados indígenas.</p>
<h3>Virreinato (1535–1821)</h3>
<p>Virrey y Real Audiencia; encomienda y repartimiento; minería de plata y haciendas; evangelización; sociedad de castas. Las <b>reformas borbónicas</b> del siglo XVIII centralizaron el poder y aumentaron impuestos, lo que molestó a los criollos.</p>
<h3>Independencia (1810–1821)</h3>
<p>Hidalgo (1810) → Morelos (Sentimientos de la Nación, 1813) → resistencia de Guerrero → Plan de Iguala e Iturbide (1821).</p>
<h3>Siglo XIX</h3>
<ul>
<li>Primer Imperio y República federal (Constitución de 1824); pugna entre federalistas y centralistas.</li>
<li>Santa Anna; independencia de Texas (1836); guerra con Estados Unidos y Tratado de Guadalupe Hidalgo (1848).</li>
<li>Plan de Ayutla (1854), Constitución de 1857, Leyes de Reforma, Guerra de Reforma (1858–1861).</li>
<li>Intervención francesa y Segundo Imperio (Maximiliano, 1864–1867). República restaurada.</li>
<li>Porfiriato (1876–1911): orden, ferrocarriles, inversión extranjera y gran desigualdad.</li>
</ul>
<h3>Revolución (1910–1920)</h3>
<p>Plan de San Luis (Madero) → Plan de Ayala (Zapata, 1911) → Decena Trágica (1913) → Plan de Guadalupe (Carranza) → Constitución de 1917 (art. 3 educación, 27 tierra y aguas, 123 trabajo).</p>
<h3>México contemporáneo</h3>
<ul>
<li>Maximato; Cárdenas: reparto agrario y expropiación petrolera (1938).</li>
<li>Milagro mexicano (1940–1970) por sustitución de importaciones; voto femenino federal (1953).</li>
<li>Movimiento estudiantil de 1968; crisis de 1976 y 1982.</li>
<li>Neoliberalismo: privatizaciones, TLCAN (1994), levantamiento zapatista (1994).</li>
<li>Alternancia en el año 2000; autonomía electoral (IFE/INE).</li>
</ul>`);

  T('historia_un', 'Historia Universal', `
${fig(F.lineaTiempo([{ a: '476', t: 'Cae Roma de Occidente' }, { a: '1453', t: 'Cae Constantinopla' }, { a: '1789', t: 'Revolución Francesa' }, { a: '1914', t: 'Primera Guerra' }, { a: '1989', t: 'Muro de Berlín' }]))}
<h3>Antigüedad y Edad Media</h3>
<p>Mesopotamia y Egipto; Grecia (polis, democracia ateniense); Roma (república e imperio). Edad Media: feudalismo, poder de la Iglesia, cruzadas; Imperio bizantino.</p>
<h3>Edad Moderna</h3>
<p>Renacimiento, humanismo, Reforma protestante, exploraciones, absolutismo, Ilustración (razón, división de poderes).</p>
<h3>Revoluciones (1760–1848)</h3>
<p>Revolución Industrial (máquina de vapor, fábrica, proletariado); independencia de Estados Unidos (1776); Revolución Francesa (1789) y era napoleónica; Congreso de Viena; revoluciones liberales de 1830 y 1848; liberalismo, nacionalismo y socialismo.</p>
<h3>Imperialismo y guerras mundiales</h3>
<ul>
<li>Imperialismo y reparto de África (Berlín 1884–1885).</li>
<li>1.ª Guerra (1914–1918): alianzas, nacionalismos; Tratado de Versalles.</li>
<li>Revolución Rusa (1917); crisis de 1929; fascismo y nazismo.</li>
<li>2.ª Guerra (1939–1945): Holocausto, bombas atómicas, creación de la ONU.</li>
</ul>
<h3>Guerra Fría y mundo actual</h3>
<p>Bloques capitalista y socialista, OTAN y Pacto de Varsovia, Plan Marshall, crisis de los misiles, carrera espacial, descolonización, caída del Muro (1989) y disolución de la URSS (1991). Globalización, revolución digital y cambio climático.</p>`);

  T('literatura', 'Literatura', `
<h3>Géneros</h3>
<table><thead><tr><th>Género</th><th>Rasgo</th><th>Subgéneros</th></tr></thead><tbody>
<tr><td>Narrativo</td><td>relata hechos</td><td>cuento, novela, mito, leyenda, fábula, epopeya</td></tr>
<tr><td>Lírico</td><td>expresa emociones</td><td>oda, elegía, soneto, canción</td></tr>
<tr><td>Dramático</td><td>se representa</td><td>tragedia, comedia, drama</td></tr>
<tr><td>Didáctico/ensayo</td><td>reflexiona y argumenta</td><td>ensayo, crónica</td></tr></tbody></table>
<h3>Narratología</h3>
<p>Narrador (protagonista, testigo, omnisciente), personajes, tiempo (analepsis y prolepsis), espacio y trama (planteamiento, nudo y desenlace).</p>
<h3>Corrientes</h3>
<ul>
<li><b>Clasicismo y Siglo de Oro:</b> Cervantes, Lope, Calderón, Sor Juana.</li>
<li><b>Romanticismo:</b> sentimiento y libertad (Bécquer).</li>
<li><b>Realismo y naturalismo:</b> observación social (Balzac, Zola).</li>
<li><b>Modernismo:</b> musicalidad y renovación (Rubén Darío, Gutiérrez Nájera).</li>
<li><b>Vanguardias:</b> ruptura (surrealismo, creacionismo).</li>
<li><b>Narrativa de la Revolución:</b> Azuela, Guzmán.</li>
<li><b>Boom latinoamericano:</b> Cortázar, García Márquez, Vargas Llosa, Fuentes.</li>
</ul>
<h3>Métrica</h3>
<p>Verso octosílabo (8), endecasílabo (11), alejandrino (14). Soneto: dos cuartetos y dos tercetos. Rima consonante (vocales y consonantes) o asonante (solo vocales).</p>`);

  const mundo = EA.mapas ? F.svg(720, 370, EA.mapas.mundo.map((p) => F.path(p.d, { fill: 'currentColor', fo: 0.07, w: 0.6 })).join(''), 'Mapa del mundo').replace('class="ea-fig"', 'class="ea-fig ea-mapa"') : '';
  const mexico = EA.mapas ? F.svg(640, 420, EA.mapas.mexico.map((p) => F.path(p.d, { fill: 'currentColor', fo: 0.07, w: 0.7 })).join(''), 'Mapa de México por entidades').replace('class="ea-fig"', 'class="ea-fig ea-mapa"') : '';

  T('geografia', 'Geografía', `
<h3>Coordenadas, husos y mapas</h3>
<p>Latitud (0°–90° N/S, desde el ecuador) y longitud (0°–180° E/O, desde Greenwich). Cada 15° de longitud hay una hora de diferencia; hacia el este es más tarde. La escala 1:50 000 indica que 1 cm equivale a 500 m.</p>
${fig(mundo, 'Los continentes en proyección Natural Earth.')}
<h3>Relieve y dinámica terrestre</h3>
<p>Núcleo, manto y corteza. La litosfera está dividida en placas: en límites convergentes hay subducción y montañas; en divergentes, dorsales; en transformantes, fallas. México está en el Cinturón de Fuego del Pacífico.</p>
<h3>Atmósfera y climas</h3>
<p>Tropósfera (clima), estratósfera (ozono), mesosfera, termosfera. El clima depende de latitud, altitud, relieve, corrientes marinas y distancia al mar.</p>
<h3>México</h3>
${fig(mexico, 'Las 32 entidades federativas.')}
<p>Sierras Madre Occidental, Oriental y del Sur; Altiplano; Eje Volcánico Transversal. Ríos principales: Bravo, Usumacinta, Grijalva, Lerma, Balsas, Pánuco.</p>
<h3>Población y economía</h3>
<p>Sectores primario, secundario y terciario; densidad, natalidad, mortalidad, migración; desarrollo humano (IDH).</p>`);

  T('filosofia', 'Filosofía', `
<h3>Disciplinas</h3>
<table><thead><tr><th>Disciplina</th><th>Pregunta central</th></tr></thead><tbody>
<tr><td>Ontología/metafísica</td><td>¿Qué existe?</td></tr><tr><td>Epistemología</td><td>¿Cómo conocemos?</td></tr>
<tr><td>Ética</td><td>¿Cómo debemos actuar?</td></tr><tr><td>Lógica</td><td>¿Qué razonamientos son válidos?</td></tr>
<tr><td>Estética</td><td>¿Qué es lo bello?</td></tr><tr><td>Política</td><td>¿Cómo organizar la vida común?</td></tr></tbody></table>
<h3>Autores clave</h3>
<ul>
<li>Sócrates (mayéutica), Platón (mundo de las ideas), Aristóteles (lógica, virtud como justo medio).</li>
<li>Descartes (duda metódica, racionalismo); Locke y Hume (empirismo); Kant (imperativo categórico).</li>
<li>Hegel (dialéctica), Marx (materialismo histórico), Nietzsche, Sartre (existencialismo).</li>
</ul>
<h3>Lógica</h3>
<p>Silogismo: dos premisas y una conclusión. Un argumento es <b>válido</b> si la conclusión se sigue necesariamente de las premisas. Falacias comunes: ad hominem, ad populum, falsa causa, petición de principio, falso dilema.</p>`);

  T('civica', 'Formación cívica y entorno socioeconómico', `
<h3>Estado mexicano</h3>
<p>República representativa, democrática, laica y federal. Poderes: <b>Ejecutivo</b> (Presidencia), <b>Legislativo</b> (Diputados y Senadores) y <b>Judicial</b>. Niveles: federación, estados y municipios.</p>
<h3>Constitución</h3>
<ul><li>Art. 1: derechos humanos y no discriminación.</li><li>Art. 3: educación.</li><li>Art. 27: propiedad de tierras y aguas.</li><li>Art. 123: trabajo.</li><li>Art. 130: separación Iglesia–Estado.</li></ul>
<h3>Participación</h3>
<p>Voto libre y secreto a partir de los 18 años; consulta popular y revocación de mandato; organizaciones civiles. El juicio de amparo protege derechos frente a actos de autoridad.</p>
<h3>Economía y sociedad</h3>
<p>Sectores productivos, modos de producción, desarrollo y subdesarrollo, globalización, sus ventajas y desigualdades. Indicadores: PIB, inflación, desempleo, IDH.</p>`);

  T('economia', 'Economía', `
<h3>Conceptos básicos</h3>
<p>Escasez y costo de oportunidad. Agentes: familias, empresas, gobierno y sector externo. Factores: tierra, trabajo, capital y organización.</p>
<h3>Oferta y demanda</h3>
${fig(F.plano({ xmin: 0, xmax: 10, ymin: 0, ymax: 10, w: 300, h: 260, fns: [{ f: (x) => 9 - 0.8 * x, label: 'Demanda', at: 1.5 }, { f: (x) => 1 + 0.8 * x, label: 'Oferta', at: 8.5 }], pts: [{ x: 5, y: 5, l: 'E' }] }), 'El precio de equilibrio está donde se cruzan las curvas (x: cantidad; y: precio).')}
<p>Demanda: al subir el precio baja la cantidad. Oferta: sube. Se desplazan por ingreso, gustos, costos, tecnología y precios relacionados.</p>
<h3>Macroeconomía</h3>
<p>PIB, inflación (INPC), desempleo, tasa de interés y tipo de cambio. Política fiscal (gasto e impuestos) y monetaria (Banco de México). Estructuras de mercado: competencia, monopolio, oligopolio.</p>`);

  T('derecho', 'Derecho', `
<h3>Norma jurídica</h3>
<p>Es obligatoria, bilateral, externa y coercible; la norma moral es interna y sin coacción estatal. Jerarquía: Constitución y tratados → leyes federales y locales → reglamentos → normas individualizadas.</p>
<h3>Fuentes</h3>
<p>Legislación, jurisprudencia, costumbre, doctrina y principios generales.</p>
<h3>Ramas</h3>
<table><thead><tr><th>Público</th><th>Privado</th><th>Social</th></tr></thead><tbody>
<tr><td>constitucional, administrativo, penal, fiscal, procesal</td><td>civil, mercantil</td><td>laboral, agrario, seguridad social</td></tr></tbody></table>
<h3>Conceptos</h3>
<p>Persona física y moral; capacidad de goce y de ejercicio; hecho y acto jurídico; contrato; delito; principios de legalidad, irretroactividad y presunción de inocencia; juicio de amparo.</p>`);

  T('administracion', 'Administración', `
<h3>Proceso administrativo</h3>
<p><b>Planeación</b> (objetivos, FODA) → <b>Organización</b> (estructura, organigrama) → <b>Dirección</b> (liderazgo, motivación, comunicación) → <b>Control</b> (indicadores, corrección).</p>
<h3>Escuelas</h3>
<ul><li>Científica: Taylor.</li><li>Clásica: Fayol (14 principios).</li><li>Burocrática: Weber.</li><li>Relaciones humanas: Mayo.</li><li>Calidad: Deming (ciclo PHVA).</li></ul>
<h3>Áreas funcionales y contabilidad</h3>
<p>Recursos humanos, mercadotecnia (producto, precio, plaza, promoción), finanzas y producción. Activo = Pasivo + Capital. Punto de equilibrio: ingresos = costos fijos + variables.</p>`);

  T('psicologia', 'Psicología', `
<h3>Corrientes</h3>
<table><thead><tr><th>Corriente</th><th>Objeto</th><th>Autores</th></tr></thead><tbody>
<tr><td>Estructuralismo</td><td>elementos de la conciencia</td><td>Wundt, Titchener</td></tr>
<tr><td>Funcionalismo</td><td>función de la mente</td><td>James</td></tr>
<tr><td>Conductismo</td><td>conducta observable</td><td>Watson, Skinner</td></tr>
<tr><td>Psicoanálisis</td><td>inconsciente</td><td>Freud</td></tr>
<tr><td>Gestalt</td><td>percepción como totalidad</td><td>Wertheimer, Köhler</td></tr>
<tr><td>Humanismo</td><td>crecimiento personal</td><td>Rogers, Maslow</td></tr>
<tr><td>Cognitivismo</td><td>procesamiento de información</td><td>Neisser, Piaget</td></tr></tbody></table>
<h3>Procesos</h3>
<p>Sensación, percepción, atención, memoria (sensorial, de trabajo, largo plazo), aprendizaje (clásico, operante, observacional), motivación y emoción.</p>
<h3>Desarrollo y bases biológicas</h3>
<p>Piaget: sensoriomotora, preoperacional, operaciones concretas y formales. Erikson: crisis psicosociales. Neurona y sinapsis; amígdala (emoción), hipocampo (memoria), corteza prefrontal (planeación).</p>`);

  T('arte', 'Arte, contexto histórico y dibujo', `
<h3>Arte universal</h3>
<ul>
<li>Egipto y Mesopotamia: monumentalidad y función religiosa.</li><li>Grecia y Roma: órdenes, proporción, arco y cúpula.</li>
<li>Románico (arco de medio punto) y gótico (arco apuntado, vitrales).</li><li>Renacimiento (perspectiva), Barroco (movimiento y claroscuro), Neoclásico.</li>
<li>Impresionismo, cubismo, surrealismo; Bauhaus y movimiento moderno.</li></ul>
<h3>Arte en México</h3>
<p>Arte prehispánico (pirámides, escultura, cerámica); barroco novohispano; neoclásico (Tolsá); muralismo (Rivera, Orozco, Siqueiros); arquitectura moderna (Barragán, Ramírez Vázquez).</p>
<h3>Dibujo y representación</h3>
<ul>
<li><b>Líneas:</b> continua (aristas visibles), de trazos (ocultas), trazo-punto (ejes), de cota.</li>
<li><b>Proyecciones:</b> planta, alzados, cortes, isométrico y perspectiva cónica.</li>
<li><b>Escala:</b> 1:100 significa que 1 cm del dibujo es 1 m real.</li>
<li><b>Volumen y textura:</b> luz, sombra y tratamiento de superficie.</li>
</ul>
${fig(F.svg(320, 180, F.line(20, 40, 300, 40, { dash: '6 5' }) + F.txt(300, 32, 'horizonte', { anchor: 'end', size: 11 }) + F.circle(160, 40, 3, { fill: 'currentColor' }) + F.txt(160, 30, 'punto de fuga', { size: 11 }) + F.line(30, 170, 160, 40, { op: 0.4 }) + F.line(290, 170, 160, 40, { op: 0.4 }) + F.line(30, 100, 160, 40, { op: 0.4 }) + F.rect(30, 100, 60, 70, { fill: 'currentColor', fo: 0.12 }) + F.line(90, 170, 120, 140) + F.line(90, 100, 120, 80) + F.line(120, 80, 120, 140), 'Perspectiva con un punto de fuga'), 'Perspectiva de un punto: las líneas en profundidad convergen en la línea de horizonte.')}`);
})();
