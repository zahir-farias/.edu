/* Ampliación de historia, geografía y ciencias sociales. Texto original. */
(function () {
  'use strict';
  const EA = window.EA;
  const M = (clave, html) => { EA.teoria[clave].html += html; };

  M('historia_mx', `
<h3>Línea del tiempo esencial</h3>
<table><thead><tr><th>Fecha</th><th>Hecho</th></tr></thead><tbody>
<tr><td>1521</td><td class="izq">Caída de México-Tenochtitlan</td></tr><tr><td>1535</td><td class="izq">Primer virrey, Antonio de Mendoza</td></tr>
<tr><td>1810–1821</td><td class="izq">Independencia: Hidalgo, Morelos, Plan de Iguala</td></tr><tr><td>1824</td><td class="izq">Constitución federal</td></tr>
<tr><td>1836 / 1846–1848</td><td class="izq">Separación de Texas y guerra con Estados Unidos (Tratado de Guadalupe Hidalgo)</td></tr>
<tr><td>1854–1857</td><td class="izq">Revolución de Ayutla y Constitución liberal</td></tr><tr><td>1858–1861</td><td class="izq">Guerra de Reforma</td></tr>
<tr><td>1862–1867</td><td class="izq">Intervención francesa e Imperio de Maximiliano; 5 de mayo de 1862 en Puebla</td></tr>
<tr><td>1876–1911</td><td class="izq">Porfiriato</td></tr><tr><td>1910–1917</td><td class="izq">Revolución y Constitución de 1917</td></tr>
<tr><td>1926–1929</td><td class="izq">Guerra Cristera</td></tr><tr><td>1934–1940</td><td class="izq">Cardenismo; expropiación petrolera (1938)</td></tr>
<tr><td>1940–1970</td><td class="izq">Milagro mexicano</td></tr><tr><td>1953</td><td class="izq">Voto femenino federal</td></tr>
<tr><td>1968</td><td class="izq">Movimiento estudiantil y represión del 2 de octubre</td></tr><tr><td>1982</td><td class="izq">Crisis de deuda y giro neoliberal</td></tr>
<tr><td>1994</td><td class="izq">TLCAN y levantamiento del EZLN</td></tr><tr><td>2000</td><td class="izq">Alternancia en la Presidencia</td></tr>
</tbody></table>
<h3>Mesoamérica</h3>
<p>Olmecas (cultura temprana de la costa del Golfo), Teotihuacan (gran ciudad del Altiplano), mayas (escritura, cero, calendarios), zapotecas (Monte Albán), toltecas y mexicas.</p>
<h3>Virreinato</h3>
<p>Economía minera y agrícola; encomienda, repartimiento y hacienda; sociedad de castas; Iglesia poderosa. Las reformas borbónicas del siglo XVIII centralizaron el poder y aumentaron la recaudación, lo que molestó a los criollos.</p>
<h3>Liberales y conservadores</h3>
<p>Los liberales querían república federal, igualdad ante la ley y separación Iglesia-Estado (Leyes de Reforma, Juárez). Los conservadores, centralismo y fueros.</p>
<h3>Los planes de la Revolución</h3>
<table><thead><tr><th>Plan</th><th>Quién</th><th>Demanda</th></tr></thead><tbody>
<tr><td>San Luis (1910)</td><td>Madero</td><td>no reelección, levantarse el 20 de noviembre</td></tr>
<tr><td>Ayala (1911)</td><td>Zapata</td><td>restitución y reparto de tierras</td></tr>
<tr><td>Guadalupe (1913)</td><td>Carranza</td><td>desconocer a Huerta</td></tr>
</tbody></table>
<p>La Constitución de 1917: artículo 3 (educación), 27 (tierra y recursos), 123 (trabajo).</p>`);

  M('historia_un', `
<h3>Antigüedad</h3>
<p>Mesopotamia (ciudades sumerias, escritura cuneiforme, código de Hammurabi), Egipto (jeroglíficos, faraones), Grecia (polis, democracia directa en Atenas, filosofía) y Roma (república, imperio, derecho). El Imperio romano de Occidente cayó en 476.</p>
<h3>Edad Media a Moderna</h3>
<p>Feudalismo: el señor da un feudo a cambio de fidelidad y ayuda militar. 1453: caída de Constantinopla. Renacimiento y humanismo; imprenta; viajes de exploración; Reforma protestante de Lutero (1517) y Contrarreforma.</p>
<h3>Era de las revoluciones</h3>
<p>Ilustración: Montesquieu (división de poderes), Rousseau (contrato social), Voltaire (tolerancia). Independencia de Estados Unidos (1776). Revolución Francesa (1789) y Declaración de los Derechos del Hombre. Napoleón, emperador en 1804. Congreso de Viena (1814–1815). Revolución Industrial en Gran Bretaña: máquina de vapor, fábricas, proletariado. Marx y Engels publican el Manifiesto en 1848.</p>
<h3>Imperialismo y guerras</h3>
<p>La Conferencia de Berlín (1884–1885) fijó reglas para repartirse África. Primera Guerra Mundial (1914–1918): la detonó el asesinato de Francisco Fernando; cayeron los imperios alemán, austrohúngaro, ruso y otomano. Revolución rusa (1917) con Lenin. Crisis de 1929. Fascismo y nazismo. Segunda Guerra Mundial (1939–1945), iniciada con la invasión de Polonia.</p>
<h3>Mundo bipolar y después</h3>
<p>ONU (1945), Plan Marshall, Guerra Fría, Revolución china (1949), crisis de los misiles (1962), descolonización, India independiente con Gandhi como referente, caída del Muro (1989) y disolución de la URSS (1991). Apartheid: segregación legal en Sudáfrica hasta los noventa. Doctrina Monroe (1823): «América para los americanos».</p>`);

  M('geografia', `
<h3>Ubicarse</h3>
<p>Latitud: distancia al ecuador (0° a 90°, N o S). Longitud: distancia a Greenwich (0° a 180°, E u O). Cada huso abarca 15°; hacia el este la hora aumenta. Del meridiano 90° O a Greenwich hay seis husos: 05:00 allá son 11:00 en Greenwich.</p>
<p><b>Escala:</b> 1:50 000 significa que 1 cm del mapa son 50 000 cm reales, es decir 500 m.</p>
<h3>Movimientos de la Tierra</h3>
<p>Rotación (24 h): día y noche. Traslación (un año) con el eje inclinado: estaciones.</p>
<h3>Interior y placas</h3>
<p>Núcleo, manto y corteza; la litosfera está dividida en placas. Límites convergentes (subducción, montañas, volcanes), divergentes (dorsales) y transformantes (sismos, como San Andrés). En el sur de México la placa de Cocos se hunde bajo la Norteamericana. El Cinturón de Fuego rodea el Pacífico.</p>
<h3>Atmósfera y climas</h3>
<p>Troposfera (clima), estratosfera (ozono), mesosfera, termosfera. La altitud baja la temperatura. La selva alta corresponde a clima cálido húmedo.</p>
<h3>México</h3>
<p>32 entidades. Sierras Madre Occidental, Oriental y del Sur; Eje Neovolcánico con el Pico de Orizaba como punto más alto. Río Bravo en la frontera norte; Usumacinta y Grijalva entre los más caudalosos. El petróleo se concentra en el Golfo. Oaxaca y Yucatán tienen alta proporción de población hablante de lenguas indígenas.</p>
<h3>Población y economía</h3>
<p>Densidad = habitantes/km². Migración por empleo, violencia o desastres. IDH combina salud, educación e ingreso. Recursos renovables (sol, viento, bosques bien manejados) y no renovables (petróleo, minerales). Asia es el continente más poblado y el Pacífico el océano más extenso.</p>`);

  M('civica', `
<h3>Forma del Estado</h3>
<p>México es una república representativa, democrática, laica y federal (artículo 40). La soberanía reside en el pueblo (artículo 39).</p>
<h3>Poderes y niveles</h3>
<p>Ejecutivo (Presidencia, seis años sin reelección), Legislativo (Congreso: Diputados y Senado) y Judicial. Niveles: federal, estatal y municipal; el municipio es el más cercano.</p>
<h3>Derechos y defensa</h3>
<table><thead><tr><th>Artículo</th><th>Tema</th></tr></thead><tbody>
<tr><td>1</td><td>derechos humanos y no discriminación</td></tr><tr><td>3</td><td>educación</td></tr><tr><td>4</td><td>igualdad, salud, familia, medio ambiente</td></tr>
<tr><td>6 y 7</td><td>expresión, información y prensa</td></tr><tr><td>27</td><td>tierra y recursos</td></tr><tr><td>123</td><td>trabajo</td></tr>
</tbody></table>
<p>El amparo protege frente a actos de autoridad; la CNDH emite recomendaciones; el INE organiza elecciones federales. La ciudadanía se ejerce a los 18 años: votar, ser votado y participar en consultas.</p>
<h3>Economía ciudadana</h3>
<p>Sectores primario (extrae), secundario (transforma) y terciario (servicios). El Banco de México emite la moneda y busca controlar la inflación.</p>`);

  M('economia', `
<h3>Escasez y decisión</h3>
<p>Los recursos son limitados y las necesidades no. Elegir implica un <b>costo de oportunidad</b>: el valor de la mejor alternativa que dejas. La curva de posibilidades de producción muestra las combinaciones máximas con los recursos disponibles.</p>
<h3>Mercado</h3>
<p>Al subir el precio baja la cantidad demandada y sube la ofrecida; se cruzan en el equilibrio. Precio fijado por debajo del equilibrio genera escasez; un mínimo por encima (como un salario mínimo) puede generar excedente. Elástica: la cantidad reacciona mucho al precio.</p>
<table><thead><tr><th>Bien</th><th>Comportamiento</th></tr></thead><tbody>
<tr><td>Sustitutos</td><td class="izq">uno reemplaza al otro (café y té)</td></tr>
<tr><td>Complementarios</td><td class="izq">se usan juntos (auto y gasolina)</td></tr>
<tr><td>Inferior</td><td class="izq">se compra menos al subir el ingreso</td></tr>
<tr><td>Público puro</td><td class="izq">no rival y no excluyente</td></tr>
</tbody></table>
<p>Competencia perfecta, monopolio (un vendedor), oligopolio (pocos).</p>
<h3>Macroeconomía</h3>
<p>PIB: valor de los bienes y servicios finales producidos en un país en un periodo. Inflación (alza general, medida con el INPC), deflación, desempleo (porcentaje de la población económicamente activa que busca y no encuentra) y recesión (caída prolongada de la actividad). Política fiscal: gasto e impuestos. Política monetaria: tasas y dinero (Banco de México). Déficit: gastar más de lo que se recauda.</p>
<h3>Comercio exterior y autores</h3>
<p>Arancel: impuesto a importaciones. Superávit: exportas más de lo que importas. Devaluar encarece importaciones y abarata exportaciones. Smith (mano invisible), Ricardo (ventaja comparativa), Marx (crítica del capital), Keynes (gasto público en las crisis).</p>`);

  M('derecho', `
<h3>Norma jurídica</h3>
<p>Se distingue de la moral, la religión y el trato social porque es bilateral (da derechos e impone deberes), heterónoma, externa y coercible (puede exigirse por la fuerza pública).</p>
<h3>Jerarquía y creación de leyes</h3>
<p>Constitución y tratados internacionales, leyes, reglamentos (los expide el Ejecutivo) y normas individualizadas (contratos, sentencias). Pueden iniciar leyes federales el Presidente, diputados y senadores, las legislaturas estatales y los ciudadanos con el porcentaje que fija la Constitución. Proceso: iniciativa, discusión, aprobación, sanción, publicación e inicio de vigencia.</p>
<h3>Ramas</h3>
<p>Público (constitucional, administrativo, penal, fiscal, internacional público), privado (civil, mercantil) y social (laboral, agrario, seguridad social).</p>
<h3>Conceptos que se preguntan</h3>
<p>Persona física y moral; capacidad de goce (ser titular) y de ejercicio (actuar por sí, en general desde los 18); acto y hecho jurídico; contrato; testamento (unilateral, personal y revocable); actor y demandado.</p>
<h3>Garantías</h3>
<p>Legalidad (la autoridad solo hace lo que la ley le permite), presunción de inocencia, irretroactividad en perjuicio, audiencia previa (artículo 14) y no ser molestado sin mandamiento escrito fundado y motivado (artículo 16). El Ministerio Público investiga delitos; la jurisprudencia es criterio obligatorio. La reforma judicial de 2024 redujo la Suprema Corte a nueve integrantes.</p>`);

  M('administracion', `
<h3>El proceso administrativo</h3>
<p><b>Planear</b> (qué y cómo), <b>organizar</b> (quién y con qué), <b>dirigir</b> (motivar y coordinar) y <b>controlar</b> (comparar y corregir). Es un ciclo, parecido a PHVA: planear, hacer, verificar, actuar.</p>
<h3>Escuelas</h3>
<p>Científica (Taylor: estudiar tiempos y métodos), clásica (Fayol: principios como unidad de mando), burocracia (Weber: reglas y jerarquía), relaciones humanas (Mayo y Hawthorne) y motivación (Maslow: fisiológicas, seguridad, pertenencia, estima, autorrealización).</p>
<h3>Herramientas</h3>
<p>FODA (fortalezas y debilidades internas; oportunidades y amenazas externas), organigrama, manual de procedimientos, diagrama de Gantt, objetivos SMART, misión (razón de ser) y visión (a dónde quiere llegar). Eficacia es lograr; eficiencia, lograr con menos recursos.</p>
<h3>Áreas y números</h3>
<p>Recursos humanos, finanzas, mercadotecnia (producto, precio, plaza, promoción) y operaciones. Activo = Pasivo + Capital. Balance general: situación en una fecha. Estado de resultados: ganancia o pérdida de un periodo. Flujo de efectivo: entradas y salidas de dinero. Liquidez: pagar a corto plazo. Punto de equilibrio: ingresos = costos; en unidades, costos fijos / (precio − costo variable unitario).</p>`);

  M('psicologia', `
<h3>Cómo distinguir las corrientes</h3>
<table><thead><tr><th>Corriente</th><th>Se interesa por</th><th>Nombres</th></tr></thead><tbody>
<tr><td>Estructuralismo</td><td>elementos de la conciencia (introspección)</td><td>Wundt, Titchener</td></tr>
<tr><td>Psicoanálisis</td><td>lo inconsciente; ello, yo y superyó</td><td>Freud</td></tr>
<tr><td>Conductismo</td><td>la conducta observable</td><td>Pávlov, Watson, Skinner</td></tr>
<tr><td>Gestalt</td><td>la percepción como totalidad</td><td>Wertheimer, Köhler</td></tr>
<tr><td>Humanismo</td><td>crecimiento personal</td><td>Rogers, Maslow</td></tr>
<tr><td>Cognitivismo</td><td>procesos mentales</td><td>Piaget, Vygotsky</td></tr>
</tbody></table>
<h3>Aprendizaje</h3>
<p>Clásico: un estímulo neutro provoca la respuesta tras asociarse. Operante: la consecuencia cambia la conducta; <b>reforzar</b> la aumenta (positivo si agrega algo, negativo si quita algo desagradable) y <b>castigar</b> la disminuye. Observacional (Bandura): se aprende viendo.</p>
<h3>Desarrollo</h3>
<p>Piaget: sensoriomotora (permanencia del objeto), preoperacional, operaciones concretas y formales. Vygotsky: zona de desarrollo próximo, lo que logras con ayuda. Erikson: ocho etapas; en la adolescencia, identidad frente a confusión.</p>
<h3>Procesos y cerebro</h3>
<p>Sensación capta; percepción interpreta. Memoria sensorial, de trabajo y a largo plazo; curva del olvido (Ebbinghaus) y posición serial. Sesgo de confirmación. Hipocampo (memoria), amígdala (emociones), lóbulo occipital (visión), área de Broca (producir lenguaje), sinapsis (comunicación neuronal), cortisol (estrés). El método experimental manipula una variable y observa su efecto. El psiquiatra es médico y puede recetar.</p>`);
})();
